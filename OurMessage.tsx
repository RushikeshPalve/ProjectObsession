import { motion } from 'motion/react';

export default function OurMessage() {
  return (
    <section className="bg-black text-white py-20 px-4 sm:px-6 md:px-8 w-full" id="our-message-section">
      <div className="text-center max-w-5xl mx-auto space-y-12 select-text">
        
        {/* Star branding illustration / logo at the top */}
        <div className="flex justify-center mb-10">
          <svg 
            width="180" 
            height="180" 
            viewBox="0 0 200 200" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg" 
            className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.35)]"
            id="brand-star-logo"
          >
            {/* 8-pointed elegant star composed of 8 needle diamond rays radiating from center (100, 100) */}
            <g transform="translate(100, 100)">
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = i * 45;
                return (
                  <path
                    key={`message-star-ray-${i}`}
                    d="M 0 0 Q -3.5 -35 0 -80 Q 3.5 -35 0 0 Z"
                    fill="currentColor"
                    transform={`rotate(${angle})`}
                  />
                );
              })}
            </g>
          </svg>
        </div>

        {/* MAIN HEADER */}
        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-white font-bold text-base sm:text-lg md:text-xl tracking-tight leading-snug">
            We Are Changing The Connotation Of Obsession
          </h2>
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 tracking-normal leading-relaxed">
            <strong className="font-bold text-white">Our connotation:</strong> Risk is a tool to help you live true to yourself.
          </p>
        </motion.div>

        {/* SECTION: Beginning */}
        <motion.div 
          className="space-y-6 pt-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
        >
          <h3 className="font-bold text-xs sm:text-sm uppercase tracking-[0.2em] text-white">
            Beginning
          </h3>
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            People are born into a system that disproportionately promotes security and safety, urging them to be "normal" and not push outside certain borders of thought. We challenge the conventional preference for security over a willingness to explore the unknown.
          </p>
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            The brand's <strong className="font-bold text-white">mission</strong> is to showcase that Risk isn't the adversary; instead, it's a powerful ally that, when harnessed correctly, can lead to an entirely different and more fulfilling life. We inspire people to overcome their fear of living in a way that is true to themselves. We promote acknowledging your innermost wishes and taking visionary action towards them.
          </p>
        </motion.div>

        {/* STANDOUT STATEMENT 1 */}
        <motion.div 
          className="py-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <blockquote className="px-6 py-2 border-y border-white/20 text-xs sm:text-[13px] md:text-sm font-bold italic text-white/90 leading-relaxed text-center mx-auto max-w-2xl">
            "People live their whole lives looking for their purpose, not understanding that they are their purpose."
          </blockquote>
        </motion.div>

        {/* SECTION: CONTINUED BEGINNING */}
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            Everyone wants security, but just as there is no light without dark, there is no security without Risk. Risk is the baseline of any beginning; most Risk something, and there is always something to Risk, so why be scared when you can embrace it and use it to your advantage?
          </p>
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            Project Obsession encourages individuals to adopt a mindset that acknowledges Risk and utilizes it to gain a competitive edge in decision-making. Understanding and embracing Risk allows individuals to act on what is true to them and confidently navigate life.
          </p>
        </motion.div>

        {/* STANDOUT QUOTE 2 */}
        <motion.div 
          className="py-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <blockquote className="px-6 py-2 border-y border-white/20 text-xs sm:text-[13px] md:text-sm font-bold italic text-white/90 leading-relaxed text-center mx-auto max-w-2xl">
            "The undaunted pursuit of personal truths, even if deemed risky by societal norms, becomes a source of excitement rather than fear."
          </blockquote>
        </motion.div>

        {/* SECTION: END OF BEGINNING */}
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            When you use our connotation of Risk you begin to define your life by leading with Risks. Every action you take and decision you make help build the future you desire, ultimately allowing you to live true to yourself.
          </p>
        </motion.div>

        {/* SECTION: Why */}
        <motion.div 
          className="space-y-6 pt-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="font-bold text-xs sm:text-sm uppercase tracking-[0.2em] text-white">
            Why
          </h3>
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            Risk in its current form is fear-mongering; even when it is spoken of, the word scares and unsettles people. In its current connotation, Risk is used to scare people from <em className="italic font-semibold text-white">their</em> truth. How can you live true to yourself if you aren't willing to "risk" anything for yourself? Switching the narrative of Risk in your mind gives you the advantage of making risky choices and taking that leap that others wouldn't dare to take.
          </p>
        </motion.div>

        {/* SECTION: Community */}
        <motion.div 
          className="space-y-6 pt-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="font-bold text-xs sm:text-sm uppercase tracking-[0.2em] text-white">
            Community
          </h3>
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            Project Obsession is a call; it's a call to embrace change, face danger, and take chances in pursuing a more authentic lifestyle. The community we aim to build is a testament to the power of living true to oneself and the transformative potential of understanding and harnessing Risk.
          </p>
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            We believe our community will stand out and inspire others to adopt our way of thinking, so they to can live true to themselves.
          </p>
        </motion.div>

        {/* SECTION: Lifestyle */}
        <motion.div 
          className="space-y-6 pt-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="font-bold text-xs sm:text-sm uppercase tracking-[0.2em] text-white">
            Lifestyle
          </h3>
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            One of Project Obsessions' main goals is to change how people interact with and respond to Risk; to do so, you must live a certain way. The lifestyle of the people who adopt our way of thinking is one of working to be the best version of yourself to benefit those around them. It is for those who wake up and try their hardest to live the most fulfilling life they can on their own accord.
          </p>
        </motion.div>

        {/* STANDOUT QUOTE 3 */}
        <motion.div 
          className="py-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <blockquote className="px-6 py-2 border-y border-white/20 text-xs sm:text-[13px] md:text-sm font-bold italic text-white/90 leading-relaxed text-center mx-auto max-w-2xl">
            "The best thing you can do for the world is to be your best."
          </blockquote>
        </motion.div>

        {/* SECTION: CONTINUED LIFESTYLE */}
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            When you live according to the Project Obsession standards your lifestyle stands out because you step outside of societal norms becoming un-normal.
          </p>
        </motion.div>

        {/* SECTION: Purpose */}
        <motion.div 
          className="space-y-6 pt-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="font-bold text-xs sm:text-sm uppercase tracking-[0.2em] text-white">
            Purpose
          </h3>
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            Project Obsession is not just a brand. It's a movement aimed at liberating people from the shackles of conformity. It appeals to those who want to lead their lives independently, make decisions that resonate with their true selves, and live authentically. We want to build a community of like-minded individuals who support each other in pursuing personal fulfilment.
          </p>
        </motion.div>

        {/* SECTION: End */}
        <motion.div 
          className="space-y-6 pt-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="font-bold text-xs sm:text-sm uppercase tracking-[0.2em] text-white">
            End
          </h3>
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            In our context, Risk isn't about being reckless or mindlessly taking chances. Risk is about understanding what is at hand and applying Risk to one's advantage. By grasping this concept, individuals can make decisions that others might shy away from, decisions that bring clarity, freedom, and a sense of authenticity without negatively impacting others.
          </p>
        </motion.div>

        {/* SECTION: Obsession Philosophy */}
        <motion.div 
          className="space-y-6 pt-8 border-t border-zinc-900"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="font-bold text-xs sm:text-sm uppercase tracking-[0.2em] text-white">
            Obsession Philosophy
          </h3>
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            Greatness is never accidental; it is born of singular focus and relentless pursuit. To build something that endures, you must have the courage to fixate on details, push past standard limitations, and refuse mediocrity. <strong className="font-bold text-white">Greatness demands obsession.</strong>
          </p>
          <p className="text-xs sm:text-[13px] md:text-sm text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto">
            When you align your deepest obsessions with purposeful action, your creative output becomes irreplaceable. It is through this uncompromising focus that true mastery is achieved. We honor the deep, unyielding commitment required to perfect a craft, spark a movement, or lead with pure conviction.
          </p>
        </motion.div>

        {/* ULTIMATE MEGA STATEMENT AT THE BOTTOM */}
        <motion.div 
          className="pt-16 pb-12 max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <blockquote className="px-6 py-3 text-base sm:text-lg md:text-xl font-bold tracking-normal text-white leading-snug text-center mx-auto max-w-2xl">
            "What you nurture becomes your reality"
          </blockquote>
        </motion.div>

      </div>
    </section>
  );
}
