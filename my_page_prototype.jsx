import { useState } from "react";

const videos = [
  { id: 1, title: "旅行Vlog｜云南大理三日游攻略", author: "@旅行达人小王", duration: "02:35", likes: "1.2k", color: "linear-gradient(135deg,#4a2a6e,#2a4a6e)", comment: "大理真的太美了！洱海边骑行那段特别治愈，请问民宿是哪家？" },
  { id: 2, title: "三分钟学会这道番茄炒蛋", author: "@美食家阿杰", duration: "01:12", likes: "856", color: "linear-gradient(135deg,#2a4e2a,#4a5a2a)", comment: "按照你的方法做了一次，家人都说好吃！👍" },
  { id: 3, title: "新手摄影入门必看的5个技巧", author: "@摄影师老李", duration: "05:20", likes: "2.3k", color: "linear-gradient(135deg,#4e2a2a,#5a3a2a)", comment: "拍照构图那部分讲得很清楚，收藏了" },
  { id: 4, title: "程序员的一天｜记录真实工作日常", author: "@码农日记", duration: "03:08", likes: "445", color: "linear-gradient(135deg,#2a2a4e,#2a3a4e)", comment: "同行握手🤝 日常太真实了哈哈" },
  { id: 5, title: "居家健身｜每天15分钟燃脂训练", author: "@健身教练小陈", duration: "04:15", likes: "678", color: "linear-gradient(135deg,#3a3a2a,#2a3a2e)", comment: "跟着练了一周，确实有效果！" },
];

function Thumbnail({ video, size = "normal" }) {
  const w = size === "small" ? 72 : 90;
  const h = size === "small" ? 52 : 64;
  return (
    <div style={{ width: w, height: h, borderRadius: 8, background: video.color, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
      <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="10" height="12" viewBox="0 0 10 12" fill="white"><polygon points="0,0 10,6 0,12" /></svg>
      </div>
      <span style={{ position: "absolute", bottom: 3, right: 5, fontSize: 10, color: "rgba(255,255,255,0.8)", background: "rgba(0,0,0,0.4)", padding: "1px 4px", borderRadius: 3 }}>{video.duration}</span>
    </div>
  );
}

function NavBar({ title, onBack, rightText, onRight }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 4px 16px", position: "sticky", top: 0, background: "#0a0a14", zIndex: 10 }}>
      <button onClick={onBack} style={{ background: "none", border: "none", padding: 4, cursor: "pointer" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
      </button>
      <span style={{ fontSize: 16, color: "#fff", fontWeight: 500 }}>{title}</span>
      {rightText ? (
        <button onClick={onRight} style={{ background: "none", border: "none", fontSize: 13, color: "#ec4899", cursor: "pointer", padding: 4 }}>{rightText}</button>
      ) : <span style={{ width: 28 }} />}
    </div>
  );
}

function HeartIcon({ filled = true }) {
  if (filled) {
    return <svg width="20" height="20" viewBox="0 0 24 24" fill="#ec4899"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>;
  }
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#636366" strokeWidth="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>;
}

function BrowseHistory({ onBack }) {
  return (
    <div>
      <NavBar title="浏览记录" onBack={onBack} rightText="清空" />
      <div style={{ padding: "0 4px" }}>
        {videos.map((v, i) => (
          <div key={v.id} style={{ display: "flex", gap: 10, padding: "12px 0", borderBottom: i < videos.length - 1 ? "1px solid #1c1c1e" : "none", cursor: "pointer" }}>
            <Thumbnail video={v} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 14, color: "#eee", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{v.title}</p>
              <p style={{ fontSize: 12, color: "#636366", margin: "4px 0 0" }}>{v.author}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MyLikes({ onBack }) {
  const [liked, setLiked] = useState(videos.map(() => true));
  const toggleLike = (i) => {
    setLiked(prev => { const n = [...prev]; n[i] = !n[i]; return n; });
  };
  return (
    <div>
      <NavBar title="我的点赞" onBack={onBack} />
      <div style={{ padding: "0 4px" }}>
        {videos.map((v, i) => (
          <div key={v.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0", borderBottom: i < videos.length - 1 ? "1px solid #1c1c1e" : "none" }}>
            <Thumbnail video={v} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 14, color: "#eee", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{v.title}</p>
              <p style={{ fontSize: 12, color: "#636366", margin: "4px 0 0" }}>{v.author}</p>
            </div>
            <button onClick={() => toggleLike(i)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, flexShrink: 0 }}>
              <HeartIcon filled={liked[i]} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function MyComments({ onBack }) {
  return (
    <div>
      <NavBar title="我的评论" onBack={onBack} />
      <div style={{ padding: "0 4px" }}>
        {videos.map((v, i) => (
          <div key={v.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0", borderBottom: i < videos.length - 1 ? "1px solid #1c1c1e" : "none", cursor: "pointer" }}>
            <Thumbnail video={v} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 13, color: "#eee", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{v.title}</p>
              <p style={{ fontSize: 11, color: "#636366", margin: "3px 0 0" }}>{v.author}</p>
            </div>
            <div style={{ width: 100, flexShrink: 0 }}>
              <p style={{ fontSize: 11, color: "#8e8e93", margin: 0, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", lineHeight: "1.4", textAlign: "right" }}>{v.comment}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function IconCircle({ children, bg }) {
  return (
    <div style={{ width: 44, height: 44, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 6px" }}>
      {children}
    </div>
  );
}

function GridItem({ icon, color, bg, label, onClick }) {
  return (
    <button onClick={onClick} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, textAlign: "center" }}>
      <IconCircle bg={bg}>{icon}</IconCircle>
      <p style={{ fontSize: 12, color: "#ccc", margin: 0 }}>{label}</p>
    </button>
  );
}

function ProfilePage({ onNavigate }) {
  return (
    <div style={{ padding: "0 4px" }}>
      {/* 头像 */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, paddingTop: 8 }}>
        <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#e85d04,#c2410c)" }} />
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 16, color: "#fff", fontWeight: 500 }}>zhangsan</span>
            <span style={{ fontSize: 10, color: "#fbbf24", background: "rgba(251,191,36,0.15)", padding: "2px 6px", borderRadius: 8 }}>V3</span>
          </div>
          <p style={{ fontSize: 11, color: "#636366", margin: "2px 0 0" }}>ID: 1</p>
        </div>
      </div>

      {/* 资产 */}
      <div style={{ background: "#1c1c1e", borderRadius: 12, padding: 14, marginBottom: 14 }}>
        <p style={{ fontSize: 11, color: "#8e8e93", margin: "0 0 2px" }}>我的资产</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ fontSize: 24, fontWeight: 500, color: "#fff", margin: 0, display: "flex", alignItems: "center", gap: 4 }}>
            1,351,519 <svg width="14" height="14" viewBox="0 0 24 24" fill="#a78bfa"><path d="M12 2L2 12l10 10 10-10L12 2z" /></svg>
          </p>
          <div style={{ display: "flex", gap: 6 }}>
            <div style={{ background: "#e85d04", borderRadius: 14, padding: "4px 12px", fontSize: 11, color: "#fff", fontWeight: 500 }}>充值</div>
            <div style={{ border: "1px solid #444", borderRadius: 14, padding: "4px 12px", fontSize: 11, color: "#aaa" }}>提现</div>
          </div>
        </div>
        <p style={{ fontSize: 11, color: "#4ade80", margin: "4px 0 0" }}>今日收益 +0</p>
      </div>

      {/* 统计 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        <div style={{ background: "#1c1c1e", borderRadius: 12, padding: 12, textAlign: "center" }}>
          <p style={{ fontSize: 12, color: "#8e8e93", margin: 0 }}>我的作品</p>
          <p style={{ fontSize: 20, color: "#fff", margin: "4px 0 0", fontWeight: 500 }}>1<span style={{ fontSize: 12, color: "#636366" }}>/100</span></p>
        </div>
        <div style={{ background: "#1c1c1e", borderRadius: 12, padding: 12, textAlign: "center" }}>
          <p style={{ fontSize: 12, color: "#8e8e93", margin: 0 }}>我的邀请</p>
          <p style={{ fontSize: 20, color: "#fff", margin: "4px 0 0", fontWeight: 500 }}>6<span style={{ fontSize: 12, color: "#636366" }}>/100</span></p>
        </div>
      </div>

      {/* 内容管理 */}
      <p style={{ fontSize: 12, color: "#888", margin: "0 0 10px" }}>内容管理</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
        <GridItem label="我的作品" bg="rgba(236,72,153,0.15)" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>} />
        <GridItem label="我的关注" bg="rgba(236,72,153,0.15)" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="#ec4899"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>} />
        <GridItem label="我的粉丝" bg="rgba(236,72,153,0.15)" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>} />
        <GridItem label="浏览记录" bg="rgba(96,165,250,0.15)" onClick={() => onNavigate("history")} icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>} />
        <GridItem label="我的评论" bg="rgba(96,165,250,0.15)" onClick={() => onNavigate("comments")} icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>} />
        <GridItem label="我的点赞" bg="rgba(96,165,250,0.15)" onClick={() => onNavigate("likes")} icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM4 21H2V10h2" /></svg>} />
      </div>

      {/* 服务与设置 */}
      <p style={{ fontSize: 12, color: "#888", margin: "0 0 10px" }}>服务与设置</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
        <GridItem label="我的钱包" bg="rgba(232,93,4,0.15)" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e85d04" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 10H2M7 15h2" /></svg>} />
        <GridItem label="我的团队" bg="rgba(56,138,221,0.15)" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#378ADD" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>} />
        <GridItem label="个人资料" bg="rgba(236,72,153,0.15)" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>} />
        <GridItem label="提款账户" bg="rgba(74,222,128,0.15)" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" /></svg>} />
        <GridItem label="设置" bg="rgba(136,136,128,0.15)" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#88887f" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>} />
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("profile");

  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", background: "#0a0a14", color: "#fff", minHeight: "100vh", maxWidth: 390, margin: "0 auto", padding: "0 12px 24px", overflowY: "auto" }}>
      {page === "profile" && <ProfilePage onNavigate={setPage} />}
      {page === "history" && <BrowseHistory onBack={() => setPage("profile")} />}
      {page === "likes" && <MyLikes onBack={() => setPage("profile")} />}
      {page === "comments" && <MyComments onBack={() => setPage("profile")} />}
    </div>
  );
}
