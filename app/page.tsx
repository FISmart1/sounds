"use client";

import { useRef, useState } from "react";

type SoundItem = {
  name: string;
  file: string;
  emoji: string;
};

export default function Home() {
  const sounds: SoundItem[] = [
    {
      name: "Hujan",
      file: "/sounds/hujan.mp3",
      emoji: "🌧️",
    },
    {
      name: "Sedih",
      file: "/sounds/sedih.mp3",
      emoji: "😢",
    },
    {
      name: "Petir",
      file: "/sounds/petir.mp3",
      emoji: "⚡",
    },
    {
      name: "Jalan",
      file: "/sounds/jalan-raya.mp3",
      emoji: "🚗",
    },
    {
      name: "Tabrakan",
      file: "/sounds/tabrakan.mp3",
      emoji: "💥",
    },
    {
      name: "Api",
      file: "/sounds/api.mp3",
      emoji: "🔥",
    },
    {
      name: "Angin",
      file: "/sounds/angin.mp3",
      emoji: "🌪️",
    },
    {
      name: "Burung",
      file: "/sounds/burung.mp3",
      emoji: "🐦",
    },
    {
      name: "Tepuk tangan",
      file: "/sounds/tepuk.mp3",
      emoji: "👏",
    },
    {
      name: "Kaget",
      file: "/sounds/kaget.mp3",
      emoji: "🫣",
    },
  ];

  const audioRefs = useRef<{
    [key: string]: HTMLAudioElement | null;
  }>({});

  const [playingSounds, setPlayingSounds] = useState<string[]>([]);

  const toggleSound = (file: string) => {
    const audio = audioRefs.current[file];

    if (!audio) return;

    const isPlaying = playingSounds.includes(file);

    // STOP
    if (isPlaying) {
      audio.pause();
      audio.currentTime = 0;

      setPlayingSounds((prev) =>
        prev.filter((s) => s !== file)
      );
    } else {
      audio.currentTime = 0;
      audio.play();

      setPlayingSounds((prev) => [...prev, file]);
    }
  };

  return (
  <main
    style={{
      minHeight: "100vh",
      background: "#0f172a",
      padding: "30px",
      color: "white",
    }}
  >
    <h1
      style={{
        textAlign: "center",
        marginBottom: "30px",
        fontSize: "32px",
        fontWeight: "bold",
      }}
    >
      🎵 Ambient Soundboard
    </h1>

    {/* AUDIO HIDDEN */}
    {sounds.map((sound) => (
      <audio
        key={sound.file}
        ref={(el) => {
          audioRefs.current[sound.file] = el;
        }}
        src={sound.file}
        loop
      />
    ))}

    {/* GRID */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit, minmax(110px, 1fr))",
        gap: "15px",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      {sounds.map((sound) => {
        const isPlaying = playingSounds.includes(
          sound.file
        );

        return (
          <button
            key={sound.file}
            onClick={() => toggleSound(sound.file)}
            style={{
              height: "110px",
              borderRadius: "18px",
              border: "none",
              cursor: "pointer",
              background: isPlaying
                ? "#ef4444"
                : "#1e293b",
              color: "white",
              transition: "0.2s",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontWeight: "bold",
            }}
          >
            <span style={{ fontSize: "32px" }}>
              {sound.emoji}
            </span>

            <span>{sound.name}</span>

            <span
              style={{
                fontSize: "12px",
                opacity: 0.7,
              }}
            >
              {isPlaying ? "STOP" : "PLAY"}
            </span>
          </button>
        );
      })}
    </div>

    {/* PLAYER */}
    {playingSounds.length > 0 && (
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "90%",
          maxWidth: "800px",
          background: "#1e293b",
          padding: "20px",
          borderRadius: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <h2
          style={{
            margin: 0,
          }}
        >
          🎧 Sedang Diputar
        </h2>

        {playingSounds.map((file) => {
          const sound = sounds.find(
            (s) => s.file === file
          );

          if (!sound) return null;

          const audio = audioRefs.current[file];

          return (
            <div
              key={file}
              style={{
                background: "#0f172a",
                padding: "14px",
                borderRadius: "14px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                }}
              >
                <div>
                  {sound.emoji} {sound.name}
                </div>

                <button
                  onClick={() =>
                    toggleSound(sound.file)
                  }
                  style={{
                    background: "#ef4444",
                    border: "none",
                    color: "white",
                    padding: "6px 12px",
                    borderRadius: "10px",
                    cursor: "pointer",
                  }}
                >
                  Stop
                </button>
              </div>

              {/* VOLUME */}
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                defaultValue={0.7}
                onChange={(e) => {
                  if (audio) {
                    audio.volume = Number(
                      e.target.value
                    );
                  }
                }}
                style={{
                  width: "100%",
                }}
              />
            </div>
          );
        })}
      </div>
    )}
  </main>
);
}