import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import GsapShimmerBackground from "@/components/GsapShimmerBackground"

interface Feature {
  step: string
  title?: string
  content: string
  image: string
}

interface FeatureStepsProps {
  features: Feature[]
  className?: string
  title?: string
  autoPlayInterval?: number
}

export function FeatureSteps({
  features,
  className = "",
  title = "How It Works",
  autoPlayInterval = 4000,
}: FeatureStepsProps) {
  const [currentFeature, setCurrentFeature] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length)
      setProgress(0)
    }, autoPlayInterval)

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100
        return prev + 100 / (autoPlayInterval / 100)
      })
    }, 100)

    return () => {
      clearInterval(timer)
      clearInterval(progressTimer)
    }
  }, [autoPlayInterval, features.length, currentFeature])

  return (
    <div className={`relative overflow-hidden p-8 md:p-16 ${className}`}>
      {/* Dynamic Background */}
      <GsapShimmerBackground />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.h2
          className="text-4xl md:text-5xl font-black mb-4 text-center text-primary"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          {title}
        </motion.h2>

        <motion.div
          className="h-1 w-32 bg-gradient-to-r from-accent via-accent/50 to-transparent rounded-full mx-auto mb-12"
          initial={{ width: 0 }}
          whileInView={{ width: 128 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
        />

        <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left side - Steps */}
          <motion.div
            className="order-2 md:order-1 space-y-6 md:space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4 md:gap-6 cursor-pointer"
                initial={{ opacity: 0.4 }}
                animate={{ opacity: index === currentFeature ? 1 : 0.5 }}
                transition={{ duration: 0.5 }}
                onClick={() => {
                  setCurrentFeature(index)
                  setProgress(0)
                }}
              >
                <motion.div
                  className={`flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center border-3 font-bold text-lg md:text-xl transition-all shadow-md ${index === currentFeature
                    ? "bg-gradient-to-br from-accent to-accent/80 border-accent text-white scale-110 shadow-lg"
                    : "bg-secondary border-border text-muted-foreground"
                    }`}
                  whileHover={{ scale: 1.05 }}
                >
                  {index < currentFeature ? (
                    <span className="text-xl">✓</span>
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </motion.div>

                <motion.div
                  className="flex-1 pt-1"
                  animate={{
                    x: index === currentFeature ? 8 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className={`text-lg md:text-xl font-bold transition-colors ${index === currentFeature ? "text-accent" : "text-primary"
                    }`}>
                    {feature.title || feature.step}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground mt-2 leading-relaxed">
                    {feature.content}
                  </p>
                </motion.div>
              </motion.div>
            ))}

            {/* Progress bar */}
            <div className="mt-8 space-y-2">
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent to-accent/70 rounded-full"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <p className="text-xs text-muted-foreground text-center">Auto-playing: {currentFeature + 1}/{features.length}</p>
            </div>
          </motion.div>

          {/* Right side - Image carousel */}
          <motion.div
            className="order-1 md:order-2 relative w-full aspect-square sm:aspect-auto sm:h-[350px] md:h-[400px] lg:h-[500px] overflow-hidden rounded-3xl shadow-2xl group"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <AnimatePresence mode="wait">
              {features.map(
                (feature, index) =>
                  index === currentFeature && (
                    <motion.div
                      key={index}
                      className="absolute inset-0 rounded-3xl overflow-hidden"
                      initial={{ y: 100, opacity: 0, rotateX: -20 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      exit={{ y: -100, opacity: 0, rotateX: 20 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    >
                      <img
                        src={feature.image}
                        alt={feature.step}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Gradient overlay */}
                      <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/40 via-black/20 to-transparent" />

                      {/* Step indicator */}
                      <motion.div
                        className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full font-bold text-primary"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        {index + 1}/{features.length}
                      </motion.div>
                    </motion.div>
                  ),
              )}
            </AnimatePresence>

            {/* Thumbnail dots */}
            <motion.div
              className="absolute bottom-4 left-4 right-4 flex gap-2 justify-center z-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {features.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setCurrentFeature(index)
                    setProgress(0)
                  }}
                  className={`h-2 rounded-full transition-all ${index === currentFeature
                    ? "w-8 bg-white shadow-lg"
                    : "w-2 bg-white/50 hover:bg-white/70"
                    }`}
                  whileHover={{ scale: 1.2 }}
                  aria-label={`Go to slide ${index + 1} of ${features.length}`}
                  aria-current={index === currentFeature ? "true" : "false"}
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
