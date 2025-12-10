"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
export function ModeToggle() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
    }, [])

    const toggleTheme = async (e: React.MouseEvent<HTMLButtonElement>) => {
        const newTheme = theme === "dark" ? "light" : "dark"

        // Check if View Transition API is supported
        if (!document.startViewTransition) {
            console.log("View Transitions not supported")
            setTheme(newTheme)
            return
        }

        // Get click position
        const x = e.clientX
        const y = e.clientY
        const endRadius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        )

        console.log("Starting view transition from", x, y)

        // Start the view transition
        const transition = document.startViewTransition(() => {
            setTheme(newTheme)
        })

        // Wait for the transition to be ready
        await transition.ready

        // Animate the clip-path
        const clipPath = [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
        ]

        document.documentElement.animate(
            {
                clipPath: theme === "dark" ? [...clipPath].reverse() : clipPath,
            },
            {
                duration: 400,
                easing: "ease-in",
                pseudoElement: theme === "dark"
                    ? "::view-transition-old(root)"
                    : "::view-transition-new(root)",
            }
        )

        console.log("View transition animation started")
    }

    if (!mounted) {
        return <Button variant="ghost" size="icon" className="w-10 h-10" />
    }

    return (
        <span>
            <AnimatedThemeToggler />
        </span>
        // <Button
        //     variant="ghost"
        //     size="icon"
        //     onClick={toggleTheme}
        //     className="relative w-10 h-10 rounded-full overflow-visible hover:bg-accent/50 transition-colors"
        // >
        /* <AnimatePresence mode="wait" initial={false}>
            <motion.div
                key={theme}
                initial={{ y: -30, opacity: 0, rotate: -90 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: 30, opacity: 0, rotate: 90 }}
                transition={{
                    duration: 0.3,
                    ease: [0.4, 0, 0.2, 1],
                }}
                className="absolute inset-0 flex items-center justify-center"
            >
                {theme === "dark" ? (
                    <Moon className="h-5 w-5 text-blue-400" />
                ) : (
                    <Sun className="h-5 w-5 text-orange-500" />
                )}
            </motion.div>
        </AnimatePresence> */
        //     <span className="sr-only">Toggle theme</span>
        // </Button>

    )
}
