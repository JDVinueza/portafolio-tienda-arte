import React, { useRef, useEffect } from 'react';
import '../assets/styles.css';

interface ImageProps {
    url: string
}

export const Image3DHover: React.FC<ImageProps> = ({ url }) => {
    const containerRef = useRef(null);
    const requestRef = useRef(null);
    const rotate = useRef({ x: 0, y: 0 });
    const target = useRef({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const percentX = (x / rect.width - 0.5) * 2;
        const percentY = (y / rect.height - 0.5) * 2;

        // Target rotation range
        target.current.y = percentX * 15;
        target.current.x = -percentY * 15;
    };

    const handleMouseLeave = () => {
        target.current = { x: 0, y: 0 };
    };

    const animate = () => {
        // Smooth interpolation (lerp)
        rotate.current.x += (target.current.x - rotate.current.x) * 0.1;
        rotate.current.y += (target.current.y - rotate.current.y) * 0.1;

        if (containerRef.current) {
            containerRef.current.style.transform = `rotateX(${rotate.current.x}deg) rotateY(${rotate.current.y}deg)`;
        }

        requestRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current);
    }, []);
    
    return (
        <div
            className="image-3d-container"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            ref={containerRef}
        >
            <img
                src={url}
                alt="3D Hover Follow Cursor"
                className="image-3d"
            />
        </div>
    );
};
