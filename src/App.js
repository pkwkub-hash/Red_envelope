import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import "./styles.css";

// --- รวมมิตรคำคม (รัก / อกหัก / ปั่นๆ / อวยพร) ---
const MIXED_QUOTES = [
  // --- โซนปั่นๆ กวนตีน ---
  "💔 เขาไม่ได้ยุ่ง เขาแค่ไม่อยากคุยกับแก",
  "🥀 เป็นได้ทุกอย่าง... ยกเว้นคนที่เขารัก",
  "📱 รอเขาตอบไลน์ ก็เหมือนรอรถไฟที่สนามบิน",
  "🗑️ ดีแทบตาย สุดท้ายเขาเลือกคนถูกใจ ไม่ใช่คนดี",
  "🚦 สถานะพี่น้อง... ท้องชนกันยังไม่ได้เลย",
  "😿 มูฟออนเป็นวงกลม เดินวนไปที่เดิม",
  "🌧️ ฝนตกให้เก็บผ้า แต่ถ้าเขาไม่เห็นค่า ให้เก็บกระเป๋า",
  "🖤 แสนดีแล้วไง เขาไม่ได้ชอบมึง จบนะ",
  "🤷‍♂️ เขาคุยแก้เหงา... แต่เราคุยแก้บน",
  "🩹 เจ็บกว่าการจากลา คือการถอยออกมาทั้งที่ยังรัก",
  "🚫 ไม่มีใครยุ่งจนไม่มีเวลาตอบ มีแต่คนที่ไม่สำคัญพอ",
  "🍂 เป็นที่ปรึกษา... พอเขาดีกัน เราก็หมาตัวนึง",
  "⚡ แชทหนักขวา... ทักไป 5 บรรทัด ตอบกลับมา 'อืม'",
  "🎪 เลิกเป็นตัวตลกในชีวิตเขาได้แล้ว",
  "📵 เบอร์โทรศัพท์ยังเบอร์เดิม แต่คนเดิมไม่มีอีกแล้ว",
  "🫂 กอดตัวเองให้แน่น ในวันที่เขาไม่ต้องการ",
  "🪦 ความรักตายไปแล้ว เหลือแต่ความทรงจำที่ยังหายใจ",
  "🌑 พระจันทร์สวยนะ... แต่เขาดูอยู่กับคนอื่น",
  "🚶‍♂️ ยืนมองเขาเดินจากไป คือสิ่งที่ทำได้ดีที่สุดตอนนี้",
  "👀 สตอรี่เขาลงให้คนอื่นดู แกจะไปเสนอหน้าดูทำไม",
  "🎈 เหมือนจะสำคัญ... แต่จริงๆ ก็แค่คนคุยคั่นเวลา",
  "🚪 เขาไม่ได้ปิดใจ... เขาแค่เปิดให้คนอื่นที่ไม่ใช่แก",
  "📉 หุ้นตกยังดูออก แต่เขาหลอก... ดูไม่ออกเลย",
  "🥀 ดอกไม้ให้ไป เขาก็เอาไปให้คนอื่นต่ออยู่ดี",
  "🛌 นอนเถอะ... เขาไม่ตอบแล้วล่ะคืนนี้",
  "🐃 โง่กว่าควาย คือรู้ว่าเขาหลอกแต่ก็ยอมให้หลอก",
  "🤧 แพ้ฝุ่นไม่เท่าไหร่ แต่แพ้ใจคนที่เขาไม่รัก เจ็บกว่า",
  "⏳ รอเขามาทั้งวัน เขาตอบกลับมาแค่วินาทีเดียว",
  "🚮 เขาเห็นแกเป็นของตาย ไม่ใช่ของรัก",
  "📖 หนังสือเล่มเดิม อ่านกี่รอบตอนจบก็เหมือนเดิม",
  "🤏 ใกล้จนเกือบจะใช่... สุดท้ายก็ได้แค่ใกล้",
  "💭 คิดไปเองทั้งนั้น เขาไม่ได้มีใจ",
  "📵 โทรไปไม่รับ คือคำตอบที่ชัดเจนที่สุดแล้ว",
  "🌧️ ฤดูฝนทำให้คนเหงา หรือเพราะเขาทำให้เราเสียใจ",
  "🏥 ยาใจไม่มีขาย อยากหายต้องทำใจเอง",
  "🤝 ยินดีด้วยนะ ที่เธอมีความสุข... โดยไม่มีฉัน",
  "👓 เขาไม่ได้ตาบอด เขาแค่ไม่ได้มองแก",
  "🏃‍♂️ เหนื่อยไหม ที่ต้องวิ่งตามคนที่เขาเดินหนี",
  "🗿 ถ้าเขาจะรัก ยืนเฉยๆ เขาก็รัก (แต่กูยืนจนเส้นเลือดขอด)",
  "💧 น้ำตาไม่ได้ช่วยให้เขากลับมา มีแต่ทำให้ตาบวม",
  "🗓️ วันสำคัญของเขา... ไม่มีเราอยู่ในนั้น",
  "🧩 เป็นจิ๊กซอว์ที่หายไป หรือเป็นแค่ชิ้นส่วนที่เขาไม่ต้องการ?",
  "🎮 เกมยังมีวันจบ แต่คนที่ไม่ใช่... ไม่มีวันได้คบ",
  "🕯️ จุดเทียนเวียนวน... เราก็แค่คนคนนึงที่เขามองข้าม",
  "🛁 ล้างหน้าให้ตาสว่าง เขาไม่ได้รักแก!",
  "🎼 เพลงเศร้าเพลงเดิม แต่ความรู้สึกตอนฟังเปลี่ยนไป",
  "📸 ลบรูปคู่มันง่าย แต่ลบความทรงจำมันยาก",
  "🏞️ สถานที่เดิมๆ แต่คนข้างๆ เธอเปลี่ยนไปแล้ว",
  "👋 บาย... ความรักที่พยายามอยู่ฝ่ายเดียว",
  "🏳️ ยอมแพ้แล้วครับ สู้คนในใจเขาไม่ไหวจริงๆ",
  "🧧 ยินดีด้วยคุณได้อั่งเปาจำนวน 20 บาท",
  "🧧 ยินดีด้วยคุณได้อั่งเปาจำนวน 30 บาท",
  "🧧 ยินดีด้วยคุณได้อั่งเปาจำนวน 50 บาท",
  "🧧 ยินดีด้วยคุณได้อั่งเปาจำนวน 100 บาท",
  "🧧 ยินดีด้วยคุณได้อั่งเปาจำนวน 200 บาท",
  "🧧 ยินดีด้วยคุณได้อั่งเปาจำนวน 300 บาท",
  "🧧 ยินดีด้วยคุณได้อั่งเปาจำนวน 500 บาท",
  "🧧 ยินดีด้วยคุณได้อั่งเปาจำนวน 1000 บาท",
  
];

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [openedEnvelopeId, setOpenedEnvelopeId] = useState(null);

  // ฟังก์ชันจุดพลุ
  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#FFD700", "#FF0000", "#FFFFFF", "#FF69B4"],
    });
  };

  const openEnvelope = (id) => {
    if (openedEnvelopeId !== null) return;

    // สุ่มคำคม
    const randomQuote =
      MIXED_QUOTES[Math.floor(Math.random() * MIXED_QUOTES.length)];
    setOpenedEnvelopeId(id);

    // รอแป๊บนึงแล้วค่อยแสดงผล
    setTimeout(() => {
      setSelectedQuote(randomQuote);
      triggerConfetti();
    }, 600);
  };

  const resetGame = () => {
    setSelectedQuote(null);
    setOpenedEnvelopeId(null);
  };

  const startGame = () => {
    setShowWelcome(false);
    // จุดพลุต้อนรับ
    setTimeout(() => {
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
        colors: ["#FFD700", "#FF0000", "#FFFFFF", "#FF69B4"],
      });
    }, 300);
  };

  return (
    <div className="App">
      {/* หน้าต้อนรับ (Welcome Popup) */}
      {showWelcome && (
        <div className="welcome-overlay">
          <div className="welcome-card">
            <div className="lantern-decoration">
              <span className="lantern">🏮</span>
              <span className="lantern">🏮</span>
            </div>

            <div className="dragon-emoji">🐉</div>

            <h1 className="welcome-title">
              <span className="glow-text">ยินดีต้อนรับ</span>
            </h1>

            <div className="chinese-text">恭喜發財</div>

            <p className="welcome-subtitle">🧧 อั่งเปาพิเศษจาก Paper 🧧</p>

            <div className="welcome-message">
              <p>📮 มีอั่งเปาถึงคุณ 9 ซอง 📮</p>
              <p className="sparkle-text">ขอให้โชคดี อิอิ</p>
            </div>

            <div className="firecracker-emoji">🧨✨🧨</div>

            <button className="welcome-btn" onClick={startGame}>
              <span className="btn-shine"></span>
              พร้อมรับอั่งเปาแล้ว! 🎊
            </button>

            <div className="coins-decoration">
              <span>🪙</span>
              <span>🪙</span>
              <span>🪙</span>
            </div>
          </div>
        </div>
      )}

      {/* หน้าหลัก */}
      {!showWelcome && (
        <>
          <header>
            <h1>🧧อั่งเปา By Paper🧧</h1>
            <p>เลือกซองเสี่ยงดวงเลย! อิอิ</p>
          </header>

          {!selectedQuote && (
            <div className="envelope-grid">
              {[...Array(9)].map((_, index) => (
                <div
                  key={index}
                  className={`red-envelope-wrapper ${
                    openedEnvelopeId === index ? "opening" : ""
                  }`}
                  onClick={() => openEnvelope(index)}
                >
                  <div className="red-envelope-body">
                    <div className="envelope-flap"></div>
                    <div className="gold-seal">
                      <span>福</span>
                    </div>
                    <div className="gold-line-bottom"></div>
                    <div className="envelope-number">No. {index + 1}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedQuote && (
            <div className="result-overlay">
              <div className="result-card">
                <div className="decoration-top">🔮✨</div>
                <h2>คำทำนายของคุณคือ</h2>
                <div className="wish-content" style={{ fontSize: "1.5rem" }}>
                  "{selectedQuote}"
                </div>
                <button className="reset-btn" onClick={resetGame}>
                  ลองอีกครั้ง (เผื่อดวงดีขึ้น) 🔄
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
