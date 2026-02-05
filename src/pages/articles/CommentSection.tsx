import React, { useState } from 'react';
import styles from './CommentSection.module.css';

interface Comment {
  id: number;
  author: string;
  avatar: string;
  text: string;
  date: string;
}

const CommentSection: React.FC = () => {
  const [commentText, setCommentText] = useState("");
  
  // ตัวอย่างข้อมูลคอมเมนต์ (Mock Data)
  const [comments] = useState<Comment[]>([
    {
      id: 1,
      author: "Jane Doe",
      avatar: "https://i.pravatar.cc/150?u=1",
      text: "ขอบคุณที่แชร์ประสบการณ์ครับ ข้อมูลเรื่อง Loop Interview มีประโยชน์มากเลย!",
      date: "2 hours ago"
    },
    {
      id: 2,
      author: "Somchai Dev",
      avatar: "https://i.pravatar.cc/150?u=2",
      text: "รอติดตามพาร์ท Technical เลยครับ อยากรู้ว่าเจอโจทย์ประมาณไหนบ้าง",
      date: "5 hours ago"
    }
  ]);

  return (
    <section className={styles.commentSection}>
      <h3 className={styles.title}>Discussion</h3>      

      {/* ส่วนแสดงรายการคอมเมนต์ (Display) */}
      <div className={styles.commentList}>
        {comments.map((comment) => (
          <div key={comment.id} className={styles.commentItem}>
            <img src={comment.avatar} alt={comment.author} className={styles.userAvatar} />
            <div className={styles.commentContent}>
              <div className={styles.commentHeader}>
                <span className={styles.authorName}>{comment.author}</span>
                <span className={styles.commentDate}>• {comment.date}</span>
              </div>
              <p className={styles.commentText}>{comment.text}</p>
              <div className={styles.commentActions}>
                <button className={styles.actionBtn}>Like</button>
                <button className={styles.actionBtn}>Reply</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className={styles.subtitle}>ร่วมแบ่งปันไอเดีย หรือแสดงความคิดเห็นต่อบทความนี้</p>
      {/* ส่วนกล่องเขียนคอมเมนต์ (Input) */}
      <div className={styles.inputContainer}>
        <img 
          src="https://i.pravatar.cc/150?u=me" 
          alt="My Avatar" 
          className={styles.userAvatar} 
        />
        <div className={styles.inputWrapper}>
          <textarea
            className={styles.commentInput}
            placeholder="เขียนข้อความที่สร้างสรรค์ที่นี่..."
            rows={1}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <button className={styles.submitBtn} type="button">
            ส่งความคิดเห็น
          </button>
        </div>
      </div>
    </section>
  );
};

export default CommentSection;