"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sun, Moon, Monitor, Palette, Check } from "lucide-react"

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Don't render anything until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <Button variant="ghost" size="sm" className="rounded-full p-2 w-10 h-10">
        <Palette className="h-4 w-4" />
      </Button>
    )
  }

  const themes = [
    {
      name: "Light",
      value: "light",
      icon: Sun,
      description: "Light mode",
    },
    {
      name: "Dark",
      value: "dark",
      icon: Moon,
      description: "Dark mode",
    },
    {
      name: "System",
      value: "system",
      icon: Monitor,
      description: "Follow system",
    },
  ]

  const getCurrentIcon = () => {
    if (theme === "system") {
      return resolvedTheme === "dark" ? Moon : Sun
    }
    return theme === "dark" ? Moon : Sun
  }

  const CurrentIcon = getCurrentIcon()

  const handleThemeChange = (newTheme: string) => {
    console.log("Changing theme to:", newTheme) // Debug log
    setTheme(newTheme)
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            variant="ghost"
            size="sm"
            className="rounded-full p-2 w-10 h-10 bg-transparent hover:bg-muted transition-all duration-300"
            aria-label="Toggle theme"
          >
            <motion.div
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <CurrentIcon className="h-4 w-4" />
            </motion.div>
          </Button>
        </motion.div>
      </PopoverTrigger>

      <PopoverContent
        className="w-48 p-2 bg-background border border-border shadow-xl rounded-xl"
        align="end"
        sideOffset={8}
      >
        <div className="space-y-1">
          <div className="px-3 py-2 text-sm font-medium text-foreground border-b border-border mb-2">Choose Theme</div>

          {themes.map((themeOption) => {
            const Icon = themeOption.icon
            const isActive = theme === themeOption.value

            return (
              <motion.button
                key={themeOption.value}
                onClick={() => handleThemeChange(themeOption.value)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="h-4 w-4" />
                <span className="flex-1 text-left">{themeOption.name}</span>
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Check className="h-3 w-3" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            )
          })}
        </div>

        {/* Debug Info */}
        <div className="mt-3 pt-3 border-t border-border">
          <div className="text-xs text-muted-foreground mb-2">
            Current: {theme} | Resolved: {resolvedTheme}
          </div>
          <div className="flex gap-2">
            <div className="w-4 h-4 rounded-full bg-background border border-border"></div>
            <div className="w-4 h-4 rounded-full bg-foreground"></div>
            <div className="w-4 h-4 rounded-full bg-primary"></div>
            <div className="w-4 h-4 rounded-full bg-muted"></div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
