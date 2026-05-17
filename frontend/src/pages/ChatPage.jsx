import { useState, useRef } from "react";
import { useChatStore } from "../store/useChatStore";

import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import ProfileHeader from "../components/ProfileHeader";
import ActiveTabSwitch from "../components/ActiveTabSwitch";
import ChatsList from "../components/ChatsList";
import ContactList from "../components/ContactList";
import ChatContainer from "../components/ChatContainer";
import NoConversationPlaceholder from "../components/NoConversationPlaceholder";

function ChatPage() {
  const { activeTab, selectedUser } = useChatStore();

  const fileInputRef = useRef(null);
  const [wallpaper, setWallpaper] = useState(localStorage.getItem("chatWallpaper") || null);

  const openFilePicker = () => fileInputRef.current?.click();
  const onFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setWallpaper(dataUrl);
      localStorage.setItem("chatWallpaper", dataUrl);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const clearWallpaper = () => {
    setWallpaper(null);
    localStorage.removeItem("chatWallpaper");
  };

  return (
    <div className="chatpage-neon-shell relative w-full max-w-6xl h-[800px]">
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={onFileChange} />
      <div className="absolute -top-10 left-16 h-24 w-24 rounded-full bg-cyan-400/25 blur-2xl" />
      <div className="absolute -bottom-8 right-20 h-28 w-28 rounded-full bg-fuchsia-500/25 blur-2xl" />
      <div className="absolute left-1/2 top-4 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent shadow-[0_0_18px_rgba(34,211,238,0.85)]" />

      <BorderAnimatedContainer>
        <div className="absolute top-7 right-20 flex items-center gap-2 z-50">
          <span className="text-sm text-slate-200">Add Wallpaper</span>
          <button
            type="button"
            onClick={openFilePicker}
            className="p-2 rounded bg-slate-800/60 hover:bg-slate-800/80 text-slate-200"
            aria-label="Add wallpaper"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M16 3l-4 4m0 0L8 3m4 4V1" />
            </svg>
          </button>
          {wallpaper && (
            <button
              type="button"
              onClick={clearWallpaper}
              className="p-2 rounded bg-slate-800/60 hover:bg-slate-800/80 text-slate-200"
              aria-label="Remove wallpaper"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        {/* LEFT SIDE */}
        <div className="neon-panel cyberpunk-scanlines w-80 border-r border-cyan-400/20 bg-slate-950/65 backdrop-blur-xl flex flex-col">
          <ProfileHeader />
          <ActiveTabSwitch />

          <div className="relative flex-1 overflow-y-auto p-4 space-y-2">
            {activeTab === "chats" ? <ChatsList /> : <ContactList />}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div
          className="neon-panel flex-1 flex flex-col border-l border-fuchsia-400/10 bg-slate-950/55 backdrop-blur-xl"
          style={
            wallpaper
              ? {
                  backgroundImage: `url(${wallpaper})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        >
          {selectedUser ? <ChatContainer /> : <NoConversationPlaceholder />}
        </div>
      </BorderAnimatedContainer>
    </div>
  );
}
export default ChatPage;
