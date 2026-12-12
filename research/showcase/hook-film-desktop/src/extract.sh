#!/bin/sh
# 桌面版錄影 → 卡片用的幀（在 mg/ 裡跑）
C=${CLIPS:-../desk/clips}
ex(){ rm -rf df/$1; mkdir -p df/$1; ffmpeg -y -loglevel error -ss $3 -t $4 -i $C/$2.mp4 -vf fps=60 -q:v 4 df/$1/%04d.jpg; echo $1 $(ls df/$1 | wc -l); }
ex U d-usseewa 0.5 4.2
ex S d-show 5.5 4.2
ex T d-seat 1.2 5.3
ex m0 d-home 0.8 1.4
ex m1 d-songs 0.2 1.4
ex m2 d-guide 0.4 1.4
ex m3 d-tour 0.6 1.4
ex m4 d-immersive 2.3 2.6
ex p0 d-songs 5.0 1.2
ex p1 d-show 1.0 1.2
ex pz d-home 2.0 1.2
ex pe d-en 1.0 1.2
ex pj d-jp 1.0 1.2
ex p3 d-usseewa 2.0 1.2
