import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Sparkles, Wand2, BookOpen, Award, Star, Download } from "lucide-react";
import FloatingCandles from "@/components/FloatingCandles";
import SpellEffect from "@/components/SpellEffect";
import ProjectCard from "@/components/ProjectCard";
import SkillBar from "@/components/SkillBar";
import CertificateCard from "@/components/CertificateCard";
import { MagicalButton } from "@/components/ui/magical-button";
import { Card } from "@/components/ui/card";
import heroBackground from "@/assets/hero-background.jpg";
import heroPhoto from "@/assets/hero-photo.jpg";
import certPython from "@/assets/cert-python.png";
import certPythonLibraries from "@/assets/cert-python-libraries.png";

const Index = () => {
  const skills = [
    { name: "Python & AI/ML", level: 95, icon: "🐍" },
    { name: "JavaScript/TypeScript", level: 90, icon: "⚡" },
    { name: "React & Next.js", level: 92, icon: "⚛️" },
    { name: "Three.js & WebGL", level: 85, icon: "🎨" },
    { name: "OpenAI Integration", level: 88, icon: "🤖" },
    { name: "Tailwind CSS", level: 93, icon: "🎭" },
  ];

  const projects = [
    { title: "Thought-Controlled Robotic Arm", description: "BCI-based robotic arm using EEG signals & AI for assisting paralyzed individuals (Ongoing)", tech: "BCI • EEG • AI" },
    { title: "Robotic Arm with OpenAI Simulation", description: "Integrated AI-driven control for robotic arm simulations", tech: "OpenAI API • Simulation" },
    { title: "Satellite Image Analysis for Military", description: "AI-based object/anomaly detection in satellite imagery", tech: "Computer Vision • Python" },
    { title: "Driver Drowsiness Detection System", description: "Real-time alert system using OpenCV & Mediapipe for fatigue detection", tech: "OpenCV • Mediapipe" },
    { title: "Secure Communication SDR Simulation", description: "Python SDR ensuring secure and robust data transmission", tech: "Python • SDR • Security" },
    { title: "Smart Traffic System Simulation", description: "AI-powered traffic management with real-time flow optimization", tech: "AI • Python • Optimization" },
    { title: "Air Draw", description: "Hand gesture recognition app for drawing in air using computer vision", tech: "Computer Vision • Python" },
    { title: "Invisibility Cloak", description: "Real-time OpenCV project making objects invisible using color masking", tech: "OpenCV • Python" },
    { title: "Stampede Detection System", description: "YOLO-based crowd anomaly detection with real-time alerts", tech: "YOLO • Computer Vision" },
    { title: "Personal AI Assistant (Jarvis)", description: "Desktop assistant with OpenAI API, speech, and voice control", tech: "OpenAI • NLP • Voice" },
    { title: "Chat Fussion", description: "WhatsApp-like app with friend system, admin panel, SQL DB", tech: "Full Stack • SQL • WebSocket" },
    { title: "Mythic Dincharya", description: "Mahabharata-inspired app with AI quizzes, DOB-based matcher, Sloka of the Day", tech: "AI • React • TypeScript" },
    { title: "Healthcare Appointment Booking", description: "Next.js app for doctor schedules, bookings, and management", tech: "Next.js • Full Stack" },
    { title: "3D Solar System Simulation", description: "Three.js model with planet speed control & tooltips", tech: "Three.js • WebGL" },
    { title: "1969 Mustang 3D Showcase", description: "Three.js car model with animations and sound", tech: "Three.js • 3D Modeling" },
    { title: "AgriAI", description: "AI-driven platform for farmers with weather insights, crop health monitoring, and market predictions", tech: "AI • Machine Learning" },
  ];

  const certifications = [
    { title: "Programming with Python 3.X", org: "SkillUp by Simplilearn", icon: "📜", imagePath: certPython },
    { title: "Python Libraries for Data Science", org: "SkillUp by Simplilearn", icon: "📜", imagePath: certPythonLibraries },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBackground})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        {/* Floating Candles */}
        <FloatingCandles />

        {/* Spell Effects */}
        <div className="absolute top-20 left-20">
          <SpellEffect delay={0} />
        </div>
        <div className="absolute top-40 right-32">
          <SpellEffect delay={0.5} />
        </div>
        <div className="absolute bottom-32 left-40">
          <SpellEffect delay={1} />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Hero Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse" />
                <img
                  src={heroPhoto}
                  alt="Vijaya Sai Nandipati"
                  className="relative w-48 h-48 rounded-full object-cover border-4 border-primary/50 shadow-glow mx-auto"
                />
              </div>
            </motion.div>

            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="inline-block mb-6"
            >
              <Wand2 className="w-16 h-16 text-primary mx-auto" />
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-magical font-black mb-4 text-magical text-glow-gold">
              Vijaya Sai Nandipati
            </h1>
            
            <motion.p 
              className="text-2xl md:text-3xl font-medieval text-primary mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              AI Wizard • Full Stack Spellcaster • Creator of Intelligent Magic
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <MagicalButton variant="spellbook" size="lg" asChild>
                <a href="/resume.pdf" download="Vijaya_Sai_Nandipati_Resume.pdf">
                  <Download className="mr-2" />
                  Download Scroll
                </a>
              </MagicalButton>
              <MagicalButton variant="enchanted" size="lg" asChild>
                <a href="#contact">
                  <Mail className="mr-2" />
                  Send Owl Post
                </a>
              </MagicalButton>
              <MagicalButton variant="enchanted" size="lg" asChild>
                <a href="#projects">
                  <BookOpen className="mr-2" />
                  View Spellbook
                </a>
              </MagicalButton>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles className="w-8 h-8 text-primary" />
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-magical font-bold text-center mb-12 text-magical">
              The Wizard's Tale
            </h2>
            
            <Card className="parchment p-8 md:p-12">
              <div className="space-y-6 text-lg">
                <p className="font-serif leading-relaxed">
                  Greetings, fellow seeker of knowledge! I am <span className="text-primary font-bold">Vijaya Sai Nandipati</span>, 
                  an AI & Data Science undergraduate at <span className="text-accent font-semibold">Amrita Vishwa Vidyapeetham</span>, 
                  wielding the ancient arts of artificial intelligence and modern web enchantments.
                </p>
                
                <p className="font-serif leading-relaxed">
                  My journey through the mystical realms of technology has led me to master the spells of 
                  <span className="text-primary"> Python, JavaScript, React, and the forbidden arts of Three.js</span>. 
                  Like a true wizard, I conjure intelligent systems that bridge the gap between imagination and reality.
                </p>

                <p className="font-serif leading-relaxed">
                  From brain-computer interfaces to enchanted web applications, I craft magical experiences that 
                  solve real-world problems with the power of AI and elegant code. My wand... er, keyboard... 
                  has brought to life projects ranging from thought-controlled robotics to mystical 3D worlds.
                </p>

                <div className="pt-6 border-t-2 border-primary/30">
                  <p className="font-magical text-xl text-primary">
                    "Any sufficiently advanced technology is indistinguishable from magic."
                  </p>
                  <p className="text-muted-foreground text-sm mt-2">- Arthur C. Clarke</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Education */}
      <section className="py-20 px-4 bg-gradient-enchanted">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-magical font-bold text-center mb-12 text-magical">
              Magical Education
            </h2>
            
            <Card className="p-8 border-primary/30 bg-card/50 backdrop-blur">
              <div className="flex items-start gap-4">
                <BookOpen className="w-12 h-12 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-magical font-bold text-primary mb-2">
                    B.Tech in Artificial Intelligence and Data Science
                  </h3>
                  <p className="text-xl text-accent mb-2">Amrita Vishwa Vidyapeetham, Nagercoil</p>
                  <p className="text-muted-foreground">Expected Graduation: 2028</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-magical font-bold text-center mb-4 text-magical">
              Magical Abilities
            </h2>
            <p className="text-center text-muted-foreground mb-12 text-lg">
              Spell Power Levels
            </p>

            <Card className="parchment p-8 md:p-12">
              {skills.map((skill, index) => (
                <SkillBar key={skill.name} {...skill} index={index} />
              ))}
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-gradient-enchanted">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, rotateY: -90 }}
            whileInView={{ opacity: 1, rotateY: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 50 }}
            viewport={{ once: true }}
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-magical font-bold text-center mb-4 text-magical">
                Enchanted Projects
              </h2>
              <p className="text-center text-muted-foreground mb-12 text-lg">
                Magical Creations & Spellwork
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, rotateY: -20 }}
                  whileInView={{ opacity: 1, rotateY: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  viewport={{ once: true }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <ProjectCard {...project} index={index} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-magical font-bold text-center mb-12 text-magical">
              Magical Scrolls & Certificates
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <CertificateCard key={cert.title} {...cert} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 px-4 bg-gradient-enchanted">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-magical font-bold text-center mb-12 text-magical">
              Legendary Achievements
            </h2>

            <div className="grid md:grid-cols-3 gap-6 text-center">
              {[
                { icon: <Award className="w-12 h-12" />, number: "15+", label: "Magical Projects" },
                { icon: <Star className="w-12 h-12" />, number: "2", label: "Certifications" },
                { icon: <Sparkles className="w-12 h-12" />, number: "100%", label: "Dedication" },
              ].map((achievement, index) => (
                <motion.div
                  key={achievement.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-8 border-primary/30 hover:border-primary transition-all hover:glow-enchanted">
                    <div className="text-primary mb-4 flex justify-center">
                      {achievement.icon}
                    </div>
                    <p className="text-4xl font-magical font-bold text-primary mb-2">
                      {achievement.number}
                    </p>
                    <p className="text-muted-foreground">{achievement.label}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-magical font-bold text-center mb-4 text-magical">
              Send an Owl Post
            </h2>
            <p className="text-center text-muted-foreground mb-12 text-lg">
              Let's Create Some Magic Together
            </p>

            <Card className="parchment p-8 md:p-12">
              <div className="space-y-6">
                <motion.a
                  href="mailto:vijayasainandipati@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-lg border border-primary/30 hover:border-primary hover:bg-primary/5 transition-all group"
                  whileHover={{ scale: 1.02 }}
                >
                  <Mail className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email Spell</p>
                    <p className="text-lg font-magical text-foreground">vijayasainandipati@gmail.com</p>
                  </div>
                </motion.a>

                <motion.a
                  href="tel:+917799415516"
                  className="flex items-center gap-4 p-4 rounded-lg border border-primary/30 hover:border-primary hover:bg-primary/5 transition-all group"
                  whileHover={{ scale: 1.02 }}
                >
                  <Phone className="w-8 h-8 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Floo Network</p>
                    <p className="text-lg font-magical text-foreground">+91-7799415516</p>
                  </div>
                </motion.a>

                <motion.div
                  className="flex items-center gap-4 p-4 rounded-lg border border-primary/30"
                >
                  <MapPin className="w-8 h-8 text-secondary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="text-lg font-magical text-foreground">Nagercoil, Tamil Nadu, India</p>
                  </div>
                </motion.div>

                <div className="pt-6 border-t-2 border-primary/30">
                  <p className="text-center text-muted-foreground mb-4">Connect on Magical Networks</p>
                  <div className="flex justify-center gap-6">
                    <motion.a
                      href="https://github.com/vijayasainandipati"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      <Github className="w-8 h-8" />
                    </motion.a>
                    <motion.a
                      href="https://www.linkedin.com/in/vijaya-sai-nandipati-147416328"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, rotate: -5 }}
                      className="text-foreground hover:text-accent transition-colors"
                    >
                      <Linkedin className="w-8 h-8" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-primary/20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.p 
            className="text-muted-foreground font-serif"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Crafted with <span className="text-primary">✨ Magic</span> by Vijaya Sai Nandipati
          </motion.p>
          <p className="text-sm text-muted-foreground mt-2">
            © 2025 • All Spells Reserved
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
