"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ModeToggle() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
    }, [])

    const toggleTheme = async (e: React.MouseEvent<HTMLButtonElement>) => {
        const newTheme = theme === "dark" ? "light" : "dark"

        if (!document.startViewTransition) {
            setTheme(newTheme)
            return
        }

        const x = e.clientX
        const y = e.clientY
        const endRadius = Math.hypot(
            Math.max(x, innerWidth - x),
            Math.max(y, innerHeight - y)
        )

        const transition = document.startViewTransition(() => {
            setTheme(newTheme)
        })

        await transition.ready

        const clipPath = [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
        ]

        document.documentElement.animate(
            {
                clipPath: theme === "dark" ? [...clipPath].reverse() : clipPath,
            },
            {
                duration: 500,
                easing: "ease-in-out",
                pseudoElement: theme === "dark"
                    ? "::view-transition-old(root)"
                    : "::view-transition-new(root)",
            }
        )
    }

    if (!mounted) {
        return <Button variant="ghost" size="icon" className="w-10 h-10" />
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="relative w-10 h-10 rounded-full overflow-hidden hover:bg-accent/50 transition-colors"
        >
            {theme === "dark" ? (
                <Moon className="h-5 w-5 text-primary" />
            ) : (
                <Sun className="h-5 w-5 text-orange-500" />
            )}
            <span className="sr-only">Toggle theme</span>
        </Button>
    )
}
