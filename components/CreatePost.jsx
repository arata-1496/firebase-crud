"use client";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/firebase.config";

export const CreatePost = () => {
  //フォームの入力内容を格納するステート
  const [title, setTitle] = useState(""); //投稿タイトル
  const [content, setContent] = useState(""); //投稿内容

  /**
   *
   * 保存(Save in Firestore)メソッド
   */
  const handleSave = async (e) => {
    e.preventDefault();
    try {
      //データベースに保存するデータを準備
      const data = {
        createdAt: new Date().toISOString(), //作成日時(よく使われる)
        title: title, //フォームから取得したtitleをdataに追加
        content: content, //フォームから取得したcontentをdataに追加
      };
      //"posts"という名前のコレクションにアクセスし、新しいドキュメントを追加
      const docRef = await addDoc(collection(db, "posts"), data);
      //フォームを空にする
      setTitle("");
      setContent("");
      //成功した場合: 追加されたドキュメントのIDと送信データをコンソールに表示
      console.log({ id: docRef.id, ...data });
    } catch (error) {
      console.error("データ保存エラー", error);
      throw error; //呼び出し元にエラーを伝える
    }
  };

  return (
    <div className="max-w-sm mx-auto my-16">
      <h1 className="text-4xl font-bold mb-8 text-center">
        FirebaseのCrud処理
      </h1>
      <form onSubmit={handleSave}>
        <div className="space-y-6">
          <Label className="block">
            タイトル
            <Input
              placeholder="タイトル"
              value={title}
              onChange={(e) => setTitle(e.target.value)} // 入力内容を更新
              type="text"
            />
          </Label>
          <Label className="block">
            本文
            <Textarea
              placeholder="つぶやきましょう！"
              value={content}
              onChange={(e) => setContent(e.target.value)} // 入力内容を更新
              className="min-h-40"
            />
          </Label>
          {/* formに設定したhandleSaveを呼び出す */}
          <Button type="submit" className="block ml-auto">
            投稿
          </Button>
        </div>
      </form>
    </div>
  );
};
