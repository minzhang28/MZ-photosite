import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

// 1. 数据源
const projects = [
  {
    id: 1,
    title: "OF EARTH",
    location: "Iceland",
    cover:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1920&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1920",
      "https://images.unsplash.com/photo-1504893524553-bfe206dd542f?q=80&w=1920",
      "https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=1920",
    ],
  },
  {
    id: 2,
    title: "AFTER THE QUIET",
    location: "Kyoto",
    cover:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1920&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1920",
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1920",
      "https://images.unsplash.com/photo-1528360983277-13d9b152c6d1?q=80&w=1920",
    ],
  },
  {
    id: 3,
    title: "ECHOES OF US",
    location: "Patagonia",
    cover:
      "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?q=80&w=1920&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?q=80&w=1920",
      "https://images.unsplash.com/photo-1518098268026-4e1c83a288f9?q=80&w=1920",
    ],
  },
  {
    id: 4,
    title: "STILL BREATHING",
    location: "Vancouver",
    cover:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1920&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1920",
      "https://images.unsplash.com/photo-1559511260-66a654ae982a?q=80&w=1920",
    ],
  },
];

export default function App() {
  // 移除 hoveredId 状态，只保留 Hero 随机和 SelectedProject
  const [randomHeroIndex, setRandomHeroIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * projects.length);
    setRandomHeroIndex(randomIndex);
  }, []);

  const stats = useMemo(() => {
    const totalPhotos = projects.reduce(
      (acc, curr) => acc + curr.images.length,
      0
    );
    const uniqueLocations = new Set(projects.map((p) => p.location)).size;
    return { totalPhotos, uniqueLocations };
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [selectedProject]);

  return (
    <div style={styles.container}>
      {/* --- Section 1: Hero --- */}
      <section style={styles.heroSection}>
        <div style={styles.heroBgWrapper}>
          <img
            src={projects[randomHeroIndex].cover}
            alt="Hero"
            style={styles.heroImage}
          />
          <div style={styles.heroOverlay} />
        </div>

        <header style={styles.header}>
          <div style={styles.logo}>AMBER PROTO</div>
          <div style={styles.logo}>INDEX</div>
        </header>

        <div style={styles.heroFooter}>
          <div style={styles.statItem}>
            <span style={styles.statNumber}>{stats.totalPhotos}</span>
            <span style={styles.statLabel}>PHOTOS</span>
          </div>
          <div style={styles.statItem}>
            <span style={styles.statNumber}>{stats.uniqueLocations}</span>
            <span style={styles.statLabel}>LOCATIONS</span>
          </div>
          <div style={styles.scrollHint}>SCROLL TO EXPLORE</div>
        </div>
      </section>

      {/* --- Section 2: List (已移除 hover 逻辑) --- */}
      <main style={styles.listSection}>
        <div style={styles.listContainer}>
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              style={styles.listItem}
            >
              <div style={styles.itemContent}>
                <span style={styles.idNumber}>
                  {String(project.id).padStart(2, "0")}
                </span>
                <h2 style={styles.title}>{project.title}</h2>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* --- Overlay: Full Screen Gallery --- */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            style={styles.galleryOverlay}
          >
            {/* 1. 动态模糊背景层 (Dynamic Blurred Background) */}
            <div style={styles.galleryBackgroundWrapper}>
              <img
                src={selectedProject.cover}
                alt="bg"
                style={styles.galleryBackgroundImage}
              />
              {/* 叠加一层黑色遮罩，确保文字可读 */}
              <div style={styles.galleryBackgroundOverlay} />
            </div>

            {/* 2. 关闭按钮 */}
            <button
              onClick={() => setSelectedProject(null)}
              style={styles.closeButton}
            >
              CLOSE
            </button>

            {/* 3. 内容滚动容器 (Content Scroller) */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              style={styles.galleryContent}
            >
              <div style={styles.galleryHeader}>
                <h1 style={styles.galleryTitle}>{selectedProject.title}</h1>
                <p style={styles.galleryLocation}>{selectedProject.location}</p>
              </div>

              <div style={styles.galleryScroll}>
                {selectedProject.images.map((img, index) => (
                  <div key={index} style={styles.galleryImageContainer}>
                    <img src={img} alt="" style={styles.galleryImage} />
                    <span style={styles.imageIndex}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                ))}

                <div style={styles.galleryFooter}>END OF PROJECT</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#0a0a0a",
    color: "#ffffff",
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    minHeight: "200vh",
  },

  // --- Hero Section ---
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    padding: "30px",
    display: "flex",
    justifyContent: "space-between",
    zIndex: 20,
    boxSizing: "border-box",
    mixBlendMode: "difference",
  },
  logo: {
    fontSize: "12px",
    fontWeight: "bold",
    letterSpacing: "2px",
  },
  heroSection: {
    position: "relative",
    height: "100vh",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  heroBgWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 0,
  },
  heroImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    opacity: 0.6,
  },
  heroOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(10,10,10,1) 100%)",
  },
  heroFooter: {
    position: "relative",
    zIndex: 10,
    padding: "0 30px 60px 30px",
    display: "flex",
    alignItems: "flex-end",
    gap: "60px",
  },
  statItem: {
    display: "flex",
    flexDirection: "column",
  },
  statNumber: {
    fontSize: "64px",
    fontWeight: "300",
    lineHeight: "1",
  },
  statLabel: {
    fontSize: "12px",
    letterSpacing: "1px",
    opacity: 0.6,
    marginTop: "10px",
  },
  scrollHint: {
    marginLeft: "auto",
    fontSize: "12px",
    opacity: 0.5,
    marginBottom: "10px",
  },

  // --- List Section ---
  listSection: {
    backgroundColor: "#0a0a0a",
    position: "relative",
    zIndex: 10,
    padding: "100px 20px",
  },
  listContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  listItem: {
    borderTop: "1px solid rgba(255, 255, 255, 0.15)",
    padding: "40px 0",
    cursor: "pointer",
    position: "relative",
    zIndex: 2,
    transition: "opacity 0.3s",
  },
  // 简单的 Hover 变暗效果，提示它是可点的，但没有弹窗
  listItemHover: {
    opacity: 0.5,
  },
  itemContent: {
    display: "flex",
    alignItems: "baseline",
    gap: "40px",
  },
  idNumber: {
    fontSize: "14px",
    fontFamily: "monospace",
    color: "rgba(255,255,255,0.4)",
  },
  title: {
    fontSize: "60px",
    fontWeight: "300",
    margin: 0,
    letterSpacing: "-2px",
  },

  // --- Gallery Overlay & Background ---
  galleryOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100vh",
    zIndex: 100,
    // 这里不再是纯色，而是依靠内部的 img 撑开
  },
  // 新增：背景容器
  galleryBackgroundWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 0,
    overflow: "hidden",
  },
  // 新增：背景图 + 模糊
  galleryBackgroundImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    filter: "blur(40px) brightness(0.4)", // 关键：高斯模糊 + 降低亮度
    transform: "scale(1.1)", // 关键：放大一点防止模糊后的白边
  },
  // 新增：额外的黑色遮罩，微调文字对比度
  galleryBackgroundOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.3)",
  },

  closeButton: {
    position: "fixed", // 即使内容滚动，关闭按钮也固定
    top: "30px",
    right: "30px",
    background: "none",
    border: "1px solid rgba(255,255,255,0.5)",
    color: "white",
    padding: "10px 20px",
    borderRadius: "20px",
    cursor: "pointer",
    zIndex: 101, // 确保在最上层
    fontSize: "12px",
    backdropFilter: "blur(10px)", // 按钮本身也带点毛玻璃
  },

  // 内容容器
  galleryContent: {
    position: "relative",
    zIndex: 10, // 在背景之上
    width: "100%",
    height: "100%",
    overflowY: "auto", // 内容在这里滚动
    overflowX: "hidden",
  },
  galleryHeader: {
    padding: "120px 40px 60px 40px",
    textAlign: "center",
  },
  galleryTitle: {
    fontSize: "80px",
    margin: "0 0 20px 0",
    fontWeight: "300",
    letterSpacing: "-2px",
    textShadow: "0 10px 30px rgba(0,0,0,0.5)", // 让字更立体
  },
  galleryLocation: {
    fontSize: "14px",
    letterSpacing: "2px",
    opacity: 0.8,
    textTransform: "uppercase",
  },
  galleryScroll: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "100px",
    paddingBottom: "100px",
  },
  galleryImageContainer: {
    width: "80%",
    maxWidth: "1000px",
    position: "relative",
    boxShadow: "0 20px 80px rgba(0,0,0,0.5)", // 给照片加阴影，让它从模糊背景中浮起来
  },
  galleryImage: {
    width: "100%",
    height: "auto",
    display: "block",
  },
  imageIndex: {
    position: "absolute",
    top: "0",
    left: "-40px",
    fontFamily: "monospace",
    fontSize: "12px",
    opacity: 0.6,
    textShadow: "0 2px 4px rgba(0,0,0,0.5)",
  },
  galleryFooter: {
    marginTop: "50px",
    fontSize: "12px",
    opacity: 0.5,
    letterSpacing: "2px",
  },
};
