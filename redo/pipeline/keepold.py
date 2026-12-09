"""keepold.py : after lesson.py w00 audio, put back the six unchanged live w00 videos (their timelines, voice tracks and
media.json entries) so they still match their rendered mp4s, which use the older, longer pauses."""
import json, subprocess
KEEP = ['w00-agents', 'w00-evals', 'w00-forget', 'w00-map', 'w00-prod', 'w00-tokens']
for s in KEEP:
    subprocess.run(['git', 'checkout', 'HEAD', '--', f'redo/sample/w00/video/{s}.timeline.json', f'redo/sample/w00/video/{s}.media.json',
                    f'redo/sample/w00/vvoice/algieba/{s}.mp3'], check=True)
old = json.loads(subprocess.run(['git', 'show', 'HEAD:redo/sample/w00/media.json'], capture_output=True, text=True, check=True).stdout)
p = 'redo/sample/w00/media.json'; new = json.load(open(p)); od = {v['slug']: v for v in old['videos']}
for v in new['videos']:
    if v['slug'] in KEEP: v['duration'] = od[v['slug']]['duration']
for k in ['vlen', 'cues', 'sent']:
    for s in KEEP: new[k][s] = old[k][s]
json.dump(new, open(p, 'w'), indent=1, ensure_ascii=False)
print('kept', len(KEEP), 'old videos')
