import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from googleapiclient.discovery import build
from datetime import datetime, timedelta
import isodate

app = Flask(__name__)
CORS(app)

# You should set this in your environment variables or a .env file
API_KEY = os.environ.get("YOUTUBE_API_KEY")

def get_youtube_service():
    if not API_KEY:
        raise ValueError("YOUTUBE_API_KEY environment variable is not set")
    return build('youtube', 'v3', developerKey=API_KEY)

def format_views(view_count):
    try:
        views = int(view_count)
        if views >= 1000000:
            return f"{views/1000000:.1f}M Views"
        elif views >= 1000:
            return f"{views/1000:.1f}K Views"
        else:
            return f"{views} Views"
    except:
        return "0 Views"

def format_timestamp(published_at):
    # Basic relative time formatting
    try:
        pub_date = datetime.fromisoformat(published_at.replace('Z', '+00:00'))
        now = datetime.now(pub_date.tzinfo)
        diff = now - pub_date
        
        if diff.days > 365:
            return f"{diff.days // 365} years ago"
        elif diff.days > 30:
            return f"{diff.days // 30} months ago"
        elif diff.days > 0:
            return f"{diff.days} days ago"
        elif diff.seconds > 3600:
            return f"{diff.seconds // 3600} hours ago"
        else:
            return "Just now"
    except:
        return published_at

@app.route('/api/search', methods=['GET'])
def search_videos():
    try:
        query = request.args.get('q')
        if not query:
            return jsonify({"error": "Query parameter 'q' is required"}), 400

        # Get optional filters
        order = request.args.get('order', 'relevance') # date, rating, relevance, title, videoCount, viewCount
        video_duration = request.args.get('videoDuration', 'any') # any, long, medium, short
        published_after = request.args.get('publishedAfter') # RFC 3339 formatted date-time value (1970-01-01T00:00:00Z)

        youtube = get_youtube_service()
        
        # Build search parameters
        search_params = {
            'q': query,
            'part': 'id,snippet',
            'maxResults': 20,
            'type': 'video',
            'order': order
        }

        if video_duration != 'any':
            search_params['videoDuration'] = video_duration
        
        if published_after:
            search_params['publishedAfter'] = published_after

        # Search for videos
        search_response = youtube.search().list(**search_params).execute()

        video_ids = [item['id']['videoId'] for item in search_response['items']]
        
        if not video_ids:
             return jsonify({"channel_row": {}, "video_rows": []})

        # Get video statistics (for views) and content details (if needed)
        videos_response = youtube.videos().list(
            id=','.join(video_ids),
            part='snippet,statistics'
        ).execute()

        video_rows = []
        for item in videos_response['items']:
            snippet = item['snippet']
            stats = item['statistics']
            
            video_data = {
                "href": f"https://www.youtube.com/watch?v={item['id']}",
                "views": format_views(stats.get('viewCount', 0)),
                "channelImg": "https://via.placeholder.com/150", # Placeholder as channel image requires another API call
                "description": snippet.get('description', ''),
                "timestamp": format_timestamp(snippet['publishedAt']),
                "channel": snippet['channelTitle'],
                "title": snippet['title'],
                "image": snippet['thumbnails']['medium']['url']
            }
            video_rows.append(video_data)

        # Structure matches db.json search_page
        response_data = {
            "channel_row": {}, # Optional: could implement channel search too
            "video_rows": video_rows
        }
        
        return jsonify(response_data)

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/resolve_videos', methods=['POST'])
def resolve_videos():
    try:
        data = request.get_json()
        video_ids = data.get('video_ids', [])
        
        if not video_ids:
            return jsonify([])

        youtube = get_youtube_service()
        
        # Get video statistics (for views) and content details
        videos_response = youtube.videos().list(
            id=','.join(video_ids),
            part='snippet,statistics'
        ).execute()

        resolved_videos = []
        for item in videos_response['items']:
            snippet = item['snippet']
            stats = item['statistics']
            
            video_data = {
                "href": f"https://www.youtube.com/watch?v={item['id']}",
                "views": format_views(stats.get('viewCount', 0)),
                "channelImg": "https://via.placeholder.com/150", # Placeholder
                "description": snippet.get('description', ''),
                "timestamp": format_timestamp(snippet['publishedAt']),
                "channel": snippet['channelTitle'],
                "title": snippet['title'],
                "image": snippet['thumbnails']['medium']['url'],
                "channelImage": "https://via.placeholder.com/150" # Added for VideoCard
            }
            resolved_videos.append(video_data)
        
        return jsonify(resolved_videos)

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=8000, debug=True)
