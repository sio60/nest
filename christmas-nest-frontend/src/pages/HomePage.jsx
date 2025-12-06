import React, { useState } from "react";
import { apiCreateNest } from "../api";
import birdImg from "../assets/bird.png";

export default function HomePage() {
  const [nickname, setNickname] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nickname.trim()) return;
    setLoading(true);
    setError("");
    try {
      const data = await apiCreateNest(nickname.trim());
      setResult(data);
    } catch (err) {
      if (err.message === "nickname_taken") {
        setError("이미 사용 중인 닉네임이에요. 다른 이름을 써볼까요?");
      } else {
        setError("문제가 발생했어요. 잠시 후 다시 시도해 주세요.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("복사됐어요!");
    } catch {
      alert("복사가 안 되면 직접 드래그해서 복사해 주세요!");
    }
  };

  return (
    <div className="page page-center">
      {!result && (
        <div className="card">
          <img
            src={birdImg}
            alt="둥지 새 로고"
            className="logo-bird"
          />
          <h1>올해 못 했던 말을, 작은 둥지에 모아볼까요?</h1>
          <p className="sub">
            닉네임을 적으면, 그 닉네임의 둥지가 만들어져요.
          </p>
          <form onSubmit={handleSubmit} className="form">
            <input
              type="text"
              placeholder="닉네임을 입력하세요"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
            {error && <div className="error">{error}</div>}
            <button type="submit" disabled={loading}>
              {loading ? "만드는 중..." : "내 둥지 만들기"}
            </button>
          </form>
        </div>
      )}

      {result && (
        <div className="card">
          <h2>{result.nickname}님의 둥지가 만들어졌어요 🎄</h2>
          <p>친구들에게 이 링크를 보내면, 익명으로 편지를 받을 수 있어요.</p>

          <div className="link-block">
            <label>친구에게 보내는 링크</label>
            <div className="link-row">
              <span className="link">{result.shareUrl}</span>
              <button onClick={() => handleCopy(result.shareUrl)}>복사</button>
            </div>
          </div>

          <div className="link-block">
            <label>내가 편지를 확인하는 링크 (꼭 저장!)</label>
            <div className="link-row">
              <span className="link">{result.ownerUrl}</span>
              <button onClick={() => handleCopy(result.ownerUrl)}>복사</button>
            </div>
          </div>

          <p className="sub">
            이 페이지를 닫아도, 위 링크로 다시 들어오면 편지를 확인할 수 있어요.
          </p>
        </div>
      )}
    </div>
  );
}
