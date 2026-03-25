import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useTheme } from "../context/ThemeContext";

export const Background = ({ children }) => {
    const { isDarkMode } = useTheme();

    const particlesInit = useCallback(async (engine) => {
        await loadSlim(engine);
    }, []);

    return (
        <>
            <Particles
                id="tsparticles"
                init={particlesInit}
                options={{
                    background: { color: { value: "transparent" } },
                    fpsLimit: 60,
                    particles: {
                        color: { value: isDarkMode ? "#ffffff" : "#4f46e5" },
                        links: { enable: false },
                        move: {
                            enable: true,
                            speed: 0.8,
                            direction: "none",
                            outModes: { default: "out" },
                        },
                        number: { density: { enable: true, area: 800 }, value: 40 },
                        opacity: { value: isDarkMode ? 0.3 : 0.15 },
                        shape: { type: "circle" },
                        size: { value: { min: 1, max: 3 } },
                    },
                    detectRetina: true,
                }}
                className="fixed inset-0 pointer-events-none z-0"
            />
            <div className="relative z-10 min-h-screen">
                {children}
            </div>
        </>
    );
};
