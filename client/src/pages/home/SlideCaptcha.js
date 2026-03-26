import React, { useRef, useState, useEffect } from 'react';

import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";

const SlideCaptcha = () => {

    const [error, setError] = useState("")

    const [position, setPosition] = useState(0); // Initial position
    const [dragging, setDragging] = useState(false); // Track dragging state
    const [dragStarted, setDragStarted] = useState(false); // Track if dragging occurred
    const [offset, setOffset] = useState(0); // Just x
    // Offset to ensure smooth dragging

    useEffect(() => {
        const handleMove = (e) => {
            if (!dragging) return;

            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;

            // Calculate new position
            let newX = clientX - offset;
            const maxX = window.innerWidth - 64;

            newX = Math.max(0, Math.min(newX, maxX));
            setPosition(newX);
            setDragStarted(true);

            e.preventDefault();
        };

        const handleStopDragging = () => {
            setDragging(false); // Stop dragging when mouse/touch ends
        };

        window.addEventListener("mousemove", handleMove);
        window.addEventListener("mouseup", handleStopDragging);
        window.addEventListener("touchmove", handleMove);
        window.addEventListener("touchend", handleStopDragging);

        return () => {
            window.removeEventListener("mousemove", handleMove);
            window.removeEventListener("mouseup", handleStopDragging);
            window.removeEventListener("touchmove", handleMove);
            window.removeEventListener("touchend", handleStopDragging);
        };
    }, [dragging, offset]);

    const handleStartDragging = (e) => {
        e.preventDefault();

        const clientX = e.touches ? e.touches[0].clientX : e.clientX;

        setOffset(clientX - position); // only x

        setDragging(true);
        setDragStarted(false); // Reset drag started state when dragging starts
    };


    useEffect(() => {
        if (dragging) {
            // Disable background scroll
            document.body.style.overflow = "hidden";
        } else {
            // Enable background scroll
            document.body.style.overflow = "";
        }
        // Cleanup to enable scroll again when component unmounts or modal closes
        return () => {
            document.body.style.overflow = "";
        };
    }, [dragging]);
    return (
        <div className="captcha-container">
            <div className="captcha-image-wrapper">
                <img src="/img.png" alt="captcha" className="captcha-image" />
                <img
                    src="/slide.png"
                    alt="puzzle"
                    className="puzzle-piece"
                    style={{ left: `${position}px` }}
                    draggable={false}
                />
            </div>

            <div className="slider-bar">
                <div className="slider-track" style={{ width: `${position + 25}px` }} />
            <div className='slide-texts'>
                Hold and slide
            </div>
                <div
                    className="slider-button"

                    style={{
                        // position: "fixed",
                        left: position,

                        zIndex: 11,
                        cursor: dragging ? "grabbing" : "pointer",
                        transition: dragging ? "none" : "all 0.2s ease-out",
                    }}
                    onMouseDown={handleStartDragging}
                    onTouchStart={handleStartDragging}
                    onMouseMove={(e) => e.preventDefault()}
                >
                    <MdOutlineKeyboardDoubleArrowRight />
                </div>
            </div>
            <div className='h-10 bg-white'>

            </div>

            {error && (
                <div className="error-message">❌ गलत स्थान, कृपया पुनः प्रयास करें</div>
            )}
        </div>
    );
};

export default SlideCaptcha;
