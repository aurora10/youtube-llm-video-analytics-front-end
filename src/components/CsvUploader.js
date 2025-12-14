import React, { useRef } from 'react';
import PublishIcon from '@material-ui/icons/Publish';
import SidebarRow from './SidebarRow';
import Papa from 'papaparse';
import { useDispatch } from 'react-redux';
// We'll need an action to store these videos or trigger a fetch
// For now, let's assume we'll dispatch an action or just log it
// import { setRecommendedVideos } from '../store/actions'; 

const CsvUploader = ({ onUpload }) => {
    const fileInputRef = useRef(null);
    const dispatch = useDispatch();

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            Papa.parse(file, {
                header: false, // Parse as array of arrays to be more flexible
                complete: (results) => {
                    console.log("Parsed CSV:", results.data);
                    
                    const videoIds = [];
                    
                    // Helper to extract ID from URL
                    const extractId = (url) => {
                        if (!url || typeof url !== 'string') return null;
                        try {
                            if (url.includes('v=')) {
                                return url.split('v=')[1].split('&')[0];
                            } else if (url.includes('youtu.be/')) {
                                return url.split('youtu.be/')[1];
                            }
                            // Basic check if it looks like an ID (11 chars, alphanumeric + _-)
                            if (/^[a-zA-Z0-9_-]{11}$/.test(url)) {
                                return url;
                            }
                            return null;
                        } catch (err) {
                            return null;
                        }
                    };

                    // Scan every cell in every row
                    results.data.forEach(row => {
                        // row is an array of values
                        Object.values(row).forEach(cell => {
                            const id = extractId(cell);
                            if (id) {
                                videoIds.push(id);
                            }
                        });
                    });

                    // Remove duplicates
                    const uniqueIds = [...new Set(videoIds)];
                    console.log("Extracted IDs:", uniqueIds);

                    if (onUpload) {
                        onUpload(uniqueIds);
                    }
                },
                error: (err) => {
                    console.error("CSV Parse Error:", err);
                    alert("Error parsing CSV file");
                }
            });
        }
    };

    const handleClick = () => {
        fileInputRef.current.click();
    };

    return (
        <div onClick={handleClick}>
            <SidebarRow Icon={PublishIcon} title="Upload CSV" />
            <input
                type="file"
                accept=".csv"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileChange}
            />
        </div>
    );
};

export default CsvUploader;
