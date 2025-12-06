import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiGetNestInfo, apiSendLetter } from "../api";

export default function WriteLetterPage() {
  const { nestId } = useParams();
  const navigate = useNavigate();

  const [ownerNickname, setOwnerNickname] = useState("");
  const [senderNickname, setSenderNickname] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await apiGetNestInfo(nestId);
        setOwnerNickname(data.nickname);
      } catch {
        setError("존재하지 않는 둥지예요. 링크를 다시 확인해 주세요.");
      }
    })();
  }, [nestId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!senderNickname.trim() || !content.trim()) return;
    setLoading(true);
    setError("");
    try {
      await apiSendLetter(nestId, senderNickname.trim(), content.trim());
      setSent(true);
    } catch {
      setError("편지를 보내는 중 문제가 생겼어요. 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return (
      <div className="page page-center">
        <div className="card">
          <h2>앗!</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!ownerNickname) {
    return (
      <div className="page page-center">
        <div className="card">
          <p>둥지를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (sent) {
    return (
      <div className="page page-center">
        <div className="card">
          <h2>편지를 보냈어요 💌</h2>
          <p>{ownerNickname}님에게 올해 하지 못한 말을 전했어요.</p>
          <button onClick={() => navigate("/")}>나도 내 둥지 만들러 가기</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-center">
      <div className="card">
        <h1>{ownerNickname}님의 둥지</h1>
        <p className="sub">
          올해 하지 못한 말을, {ownerNickname}님에게 전해 보세요.
        </p>

        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            placeholder="당신의 닉네임"
            value={senderNickname}
            onChange={(e) => setSenderNickname(e.target.value)}
          />
          <textarea
            rows={6}
            placeholder="하고 싶었던 말을 적어주세요."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          {error && <div className="error">{error}</div>}
          <button type="submit" disabled={loading}>
            {loading ? "보내는 중..." : "편지 보내기"}
          </button>
        </form>
      </div>
    </div>
  );
}
