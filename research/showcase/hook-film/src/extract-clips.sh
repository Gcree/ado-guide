#!/bin/sh
# 從 Reel 版錄的網站畫面抽出要放進卡片的幀（在 src/ 裡跑；CLIPS 指向 reel 的 clips 資料夾）
CLIPS=${CLIPS:-../../reel/clips}
ex(){ rm -rf cf/$1; mkdir -p cf/$1; ffmpeg -y -loglevel error -ss $3 -t $4 -i $CLIPS/$2.mp4 -vf fps=60 -q:v 4 cf/$1/%04d.jpg; }
ex u usseewa 0.9 4.2     # うっせぇわ 練習頁，Hey! Hey! 喊聲提示
ex s song-show 8.7 4.2   # 唱 練習頁，螢光棒 橘、黃＋大合唱＋拍手提示
ex t seat2 1.6 5.2       # 有明競技場 輸入 地板 A2 3 20 → ≈17m
