import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Circle, Eraser, Expand, Minus, MousePointer2, Pen, Plus, Redo2, Square, Trash2, Type, Undo2, Users, X } from 'lucide-react';
import { Button } from '@/components/Visuals';

type Tool = 'pen' | 'eraser' | 'line' | 'rectangle' | 'text';

type Point = { x: number; y: number };

export default function Whiteboard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tool, setTool] = useState<Tool>('pen');
  const [color, setColor] = useState('#17324d');
  const [size, setSize] = useState(5);
  const [drawing, setDrawing] = useState(false);
  const [start, setStart] = useState<Point | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [future, setFuture] = useState<string[]>([]);
  const [fullscreen, setFullscreen] = useState(false);
  const [toast, setToast] = useState('');
  const baseSnapshotRef = useRef<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.fillStyle = '#fffdf9';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.lineCap = 'round';
    context.lineJoin = 'round';
  }, []);

  function snapshot(): string | null { return canvasRef.current?.toDataURL() ?? null; }
  function restore(data: string) { const canvas = canvasRef.current; if (!canvas) return; const image = new Image(); image.onload = () => canvas.getContext('2d')?.drawImage(image, 0, 0); image.src = data; }
  function pointFromEvent(event: React.PointerEvent<HTMLCanvasElement>): Point { const canvas = canvasRef.current!; const rect = canvas.getBoundingClientRect(); return { x: (event.clientX - rect.left) * (canvas.width / rect.width), y: (event.clientY - rect.top) * (canvas.height / rect.height) }; }
  function begin(event: React.PointerEvent<HTMLCanvasElement>) { const point = pointFromEvent(event); const current = snapshot(); baseSnapshotRef.current = current; if (current) setHistory((items) => [...items.slice(-18), current]); setFuture([]); setDrawing(true); setStart(point); const context = canvasRef.current?.getContext('2d'); if (!context || tool === 'text' || tool === 'rectangle' || tool === 'line') return; context.beginPath(); context.moveTo(point.x, point.y); context.strokeStyle = tool === 'eraser' ? '#fffdf9' : color; context.lineWidth = tool === 'eraser' ? size * 3 : size; }
  function draw(event: React.PointerEvent<HTMLCanvasElement>) { if (!drawing || !start) return; const point = pointFromEvent(event); const canvas = canvasRef.current; const context = canvas?.getContext('2d'); if (!canvas || !context) return; if (tool === 'pen' || tool === 'eraser') { context.lineTo(point.x, point.y); context.stroke(); return; } if (baseSnapshotRef.current) restore(baseSnapshotRef.current); context.strokeStyle = color; context.lineWidth = size; context.beginPath(); if (tool === 'rectangle') context.rect(start.x, start.y, point.x - start.x, point.y - start.y); if (tool === 'line') { context.moveTo(start.x, start.y); context.lineTo(point.x, point.y); } context.stroke(); }
  function end(event: React.PointerEvent<HTMLCanvasElement>) { if (!drawing) return; const point = pointFromEvent(event); const canvas = canvasRef.current; const context = canvas?.getContext('2d'); if (tool === 'text' && canvas && context) { const value = window.prompt('Add a note to the whiteboard'); if (value?.trim()) { context.fillStyle = color; context.font = `${Math.max(14, size * 4)}px DM Sans, sans-serif`; context.fillText(value.trim(), point.x, point.y); } } setDrawing(false); setStart(null); baseSnapshotRef.current = null; }
  function undo() { const previous = history[history.length - 1]; const current = snapshot(); if (!previous || !current) return; setFuture((items) => [...items, current]); setHistory((items) => items.slice(0, -1)); restore(previous); }
  function redo() { const next = future[future.length - 1]; const current = snapshot(); if (!next || !current) return; setHistory((items) => [...items, current]); setFuture((items) => items.slice(0, -1)); restore(next); }
  function clear() { const canvas = canvasRef.current; if (!canvas) return; const current = snapshot(); if (current) setHistory((items) => [...items, current]); const context = canvas.getContext('2d'); if (context) { context.fillStyle = '#fffdf9'; context.fillRect(0, 0, canvas.width, canvas.height); } setFuture([]); }
  function flash(message: string) { setToast(message); window.setTimeout(() => setToast(''), 2000); }
  return <div className={`whiteboard-page ${fullscreen ? 'whiteboard-fullscreen' : ''}`}><div className="whiteboard-header"><div><div className="eyebrow"><Pen size={14} /> Make it visible</div><h1>Shared whiteboard</h1><p>Sketch, map, and think out loud together.</p></div><div className="whiteboard-header-actions"><div className="board-presence"><span className="presence-stack"><i>AM</i><i>MC</i><i>AS</i></span><span><strong>3 collaborators</strong><small>Simulated locally</small></span></div><Button variant="secondary" onClick={() => flash('Board link copied for your demo')}><Users size={15} /> Invite</Button><button className="icon-button" onClick={() => setFullscreen(!fullscreen)} aria-label="Toggle fullscreen">{fullscreen ? <X size={19} /> : <Expand size={19} />}</button></div></div>{toast && <div className="toast"><Circle size={12} fill="currentColor" /> {toast}</div>}<div className="whiteboard-shell"><div className="board-toolbar"><div className="tool-group"><button className={tool === 'pen' ? 'active' : ''} onClick={() => setTool('pen')} title="Pen"><Pen size={18} /></button><button className={tool === 'eraser' ? 'active' : ''} onClick={() => setTool('eraser')} title="Eraser"><Eraser size={18} /></button><button className={tool === 'line' ? 'active' : ''} onClick={() => setTool('line')} title="Line"><Minus size={19} /></button><button className={tool === 'rectangle' ? 'active' : ''} onClick={() => setTool('rectangle')} title="Rectangle"><Square size={17} /></button><button className={tool === 'text' ? 'active' : ''} onClick={() => setTool('text')} title="Text"><Type size={18} /></button></div><div className="toolbar-divider" /><div className="color-swatches"><button className={color === '#17324d' ? 'selected' : ''} style={{ background: '#17324d' }} onClick={() => setColor('#17324d')} /><button className={color === '#148477' ? 'selected' : ''} style={{ background: '#148477' }} onClick={() => setColor('#148477')} /><button className={color === '#d66d53' ? 'selected' : ''} style={{ background: '#d66d53' }} onClick={() => setColor('#d66d53')} /><button className={color === '#e1aa42' ? 'selected' : ''} style={{ background: '#e1aa42' }} onClick={() => setColor('#e1aa42')} /></div><div className="brush-size"><button onClick={() => setSize(Math.max(2, size - 1))}><Minus size={13} /></button><span style={{ width: `${Math.min(30, size * 2 + 5)}px`, height: `${Math.min(30, size * 2 + 5)}px` }} /><button onClick={() => setSize(Math.min(12, size + 1))}><Plus size={13} /></button></div><div className="toolbar-spacer" /><button className="toolbar-action" onClick={undo} disabled={!history.length}><Undo2 size={17} /> <span>Undo</span></button><button className="toolbar-action" onClick={redo} disabled={!future.length}><Redo2 size={17} /> <span>Redo</span></button><button className="toolbar-action danger-action" onClick={clear}><Trash2 size={17} /> <span>Clear</span></button></div><div className="board-canvas-wrap"><div className="board-grid" /><canvas ref={canvasRef} width={1400} height={800} onPointerDown={begin} onPointerMove={draw} onPointerUp={end} onPointerLeave={end} aria-label="Interactive whiteboard canvas" /><div className="board-hint"><MousePointer2 size={14} /> {tool === 'text' ? 'Click anywhere to add a note' : 'Draw freely on the board'}</div></div><div className="board-footer"><span><Circle size={9} fill="#38a88b" color="#38a88b" /> Changes are local to this browser</span><button onClick={() => flash('Board options opened')}>Board options <ChevronDown size={15} /></button></div></div></div>;
}
