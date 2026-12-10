#!/bin/bash
# Render 3 chunks in parallel, then concatenate them losslessly.
cd "$(dirname "$0")"
rm -f chunk_*.mp4 video_noaudio.mp4
for k in 0 1 2; do node render.js $k 3 > render_$k.log 2>&1 & done
wait
cat render_*.log | grep -E "done|ERROR" 
printf "file 'chunk_0.mp4'\nfile 'chunk_1.mp4'\nfile 'chunk_2.mp4'\n" > chunks.txt
ffmpeg -nostdin -y -v error -f concat -safe 0 -i chunks.txt -c copy -movflags +faststart video_noaudio.mp4
ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames,width,height,r_frame_rate -of csv=p=0 video_noaudio.mp4
echo RENDER_FINISHED
