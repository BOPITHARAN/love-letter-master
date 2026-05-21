"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(TextPlugin);

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (showContent) {
      const text = `Dear Mom and my love,<br/><br/>

Today is March 8th, a day we celebrate the most wonderful women in our lives. I want to send you both my best wishes, straight from the bottom of my heart.<br/>

Dear Mom, you are the greatest woman in my life. You've dedicated your whole life to loving, caring for, and sacrificing for me. I am incredibly grateful for everything you've done. I wish you good health, peace, and a constant smile on your face. I love you so much!<br/>

My love, you are the most amazing woman I've ever met. You are my motivation, joy, and happiness. I love you for everything you are, for your gentleness, warmth, and radiant smile. I wish you a very happy and beautiful March 8th. I hope we will always be together, happy.<br/>

I am so fortunate to have you both in my life. You are the two most important women to me. I love you both very much!<br/>

Happy International Women's Day!<br/>

With love,`;

      gsap.to("#letter-content", {
        duration: 10,
        text: {
          value: text,
          preserveSpaces: true,
        },
        opacity: 1,
        onComplete: () => {
          // Add floating hearts after text completion
          const container = document.querySelector(".letter-container");
          if (container) {
            for (let i = 0; i < 5; i++) {
              const heart = document.createElement("div");
              heart.className = "floating-heart";
              heart.innerHTML = "❤️";
              heart.style.left = `${i * 20 + 10}%`;
              container.appendChild(heart);
            }

            // Add gif image after text
            const gifContainer = document.createElement("div");
            gifContainer.className = "flex justify-center w-full mt-8";
            const gifImage = document.createElement("img");
            gifImage.src = "/cute-love.gif"; // Make sure to add this gif to your public folder
            gifImage.alt = "Cute love gif";
            gifImage.className = "w-48 h-48 object-contain opacity-0";
            gifContainer.appendChild(gifImage);
            document
              .querySelector("#letter-content")
              ?.parentElement?.appendChild(gifContainer);

            // Animate gif appearance
            gsap.to(gifImage, {
              duration: 1,
              opacity: 1,
              delay: 0.5,
            });
          }
        },
      });
    }
  }, [showContent]);

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => {
      setShowContent(true);
    }, 800);
  };

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="w-full letter-container flex justify-center items-center">
        <Card className="relative w-[800px] bg-white/80 backdrop-blur-sm border-2 border-rose-200 overflow-hidden p-0">
          <CardContent className="p-6 ">
            {!isOpen ? (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-16"
              >
                <Button
                  onClick={handleOpen}
                  className="cursor-pointer bg-rose-500 hover:bg-rose-600 text-white px-8 py-6 rounded-full"
                >
                  <Heart className="mr-2 h-6 w-6 animate-heartbeat" />
                  Open My Heart
                </Button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className={`letter-content ${showContent ? "show" : ""}`}
              >
                <div
                  id="letter-content"
                  className="font-dancing-script text-2xl leading-relaxed mt-8 text-gray-900"
                  dangerouslySetInnerHTML={{ __html: "" }}
                ></div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
