import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { apiGetLetters } from "../api";
import birdImg from "../assets/bird.png";

export default function NestOwnerPage() {
  const { nestId } = useParams();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [nickname, setNickname] = useState("");
  const [letters, setLetters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedLetter, setSelectedLetter] = useState(null);

  useEffect(() => {
    (async () => {
      if (!token) {
        setError("읽기 권한이 없어요. 올바른 링크인지 확인해 주세요.");
        setLoading(false);
        return;
      }
      try {
        const data = await apiGetLetters(nestId, token);
        setNickname(data.nickname);
        setLetters(data.letters || []);
      } catch (e) {
        if (e.message === "forbidden") {
          setError("읽기 권한이 없어요. 링크를 다시 확인해 주세요.");
        } else {
          setError("편지를 불러오는 중 문제가 생겼어요.");
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [nestId, token]);

  if (loading) {
    return (
      <div className="page page-center">
        <div className="card">
          <p>둥지를 여는 중...</p>
        </div>
      </div>
    );
  }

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

  return (
    <div className="page page-center">
      <div className="card">
        <img
          src={birdImg}
          alt="둥지 로고"
          className="nest-image"
        />
        <h1>{nickname}님의 둥지</h1>

        {letters.length === 0 && (
          <p className="sub">
            아직 도착한 편지가 없어요. 친구들에게 링크를 보내보면 어떨까요?
          </p>
        )}

        {letters.length > 0 && (
          <>
            <p className="sub">
              지금까지 <strong>{letters.length}</strong>개의 편지가 도착했어요.
            </p>
            <ul className="letter-list">
              {letters.map((letter) => (
                <li
                  key={letter.id}
                  className="letter-item"
                  onClick={() => setSelectedLetter(letter)}
                >
                  <span className="sender">
                    {letter.sender_nick}님의 편지가 도착했어요.
                  </span>
                  <span className="date">
                    {new Date(letter.created_at).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {selectedLetter && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedLetter(null)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedLetter.sender_nick}님의 편지</h3>
            <p className="letter-content">{selectedLetter.content}</p>
            <button onClick={() => setSelectedLetter(null)}>닫기</button>
          </div>
        </div>
      )}
    </div>
  );
}
