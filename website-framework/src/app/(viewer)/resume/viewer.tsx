'use client'
import React, { useState, useEffect, useRef } from 'react'
import { resumeFilename } from './resume-filename';
import type { PDFDocumentProxy, PDFPageProxy } from 'pdfjs-dist';

type RenderTask = ReturnType<PDFPageProxy['render']>;

const Viewer = () => {
	const [scale, setScale] = useState(1.0);
	const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
	const renderTaskRef = useRef<RenderTask | null>(null);

	// helpers for zooming
	const values = [0.002, 0.004, 0.006, 0.008, 0.009, 0.011, 0.012, 0.014, 0.016, 0.018]; // bezier ease-in baseline
	const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
	const easeIn = (num: number) => {
		const factor = num / 0.1;
		return values.map(n => n * factor);
	}

	useEffect(() => {
		const loadPDF = async () => {
			try {
				const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');

				//pdfjs.GlobalWorkerOptions.workerSrc = "//mozilla.github.io/pdf.js/build/pdf.worker.js";
				pdfjs.GlobalWorkerOptions.workerSrc = "https://unpkg.com/pdfjs-dist@5.6.205/legacy/build/pdf.worker.min.mjs";

				const loadingTask = pdfjs.getDocument(resumeName);
				const pdf = await loadingTask.promise;

				setPdfDoc(pdf);

			} catch (error) {
				console.error('Failed to load resume PDF:', error);
				alert('Error loading PDF file');
			}
		};

		loadPDF();
	}, []);

	
	useEffect(() => {
		if (!pdfDoc) return;

		let cancelled = false;

		const renderPage = async () => {
			const previousTask = renderTaskRef.current;

			if (previousTask) {
				previousTask.cancel();

				try {
					await previousTask.promise;
				} catch (error) {
					if (!(error instanceof Error) || error.name !== 'RenderingCancelledException') {
						console.error(error);
					}
				}
			}

			if (cancelled) return;

			const page = await pdfDoc.getPage(1);

			if (cancelled) return;

			const canvas = document.getElementById("canvas") as HTMLCanvasElement;
			const container = document.getElementById("pdf-container");
			if (!container) return;

			const context = canvas.getContext("2d");
			if (!context) return;

			canvas.style.width = `${scale * parseInt(getComputedStyle(container).height, 10)}px`;

			const resolutionScale = Math.floor(parseInt(getComputedStyle(canvas).width, 10) / 2000) + 3;

			const viewport = page.getViewport({ scale: resolutionScale });

			canvas.height = Math.floor(viewport.height);
			canvas.width = Math.floor(viewport.width);

			const containerHeight = parseInt(getComputedStyle(container).height, 10);
			const containerWidth = parseInt(getComputedStyle(container).width, 10);
			const mX = (containerWidth - parseInt(getComputedStyle(canvas).width, 10)) / 2;

			canvas.style.marginLeft = mX > 0 ? `${mX}px` : "0px";
			canvas.style.marginRight = mX > 0 ? `${mX}px` : "0px";

			const mY = (containerHeight - parseInt(getComputedStyle(canvas).height, 10)) / 2;

			canvas.style.marginTop = mY > 0 ? `${mY}px` : "0px";
			canvas.style.marginBottom = mY > 0 ? `${mY}px` : "0px";

			if (cancelled) return;

			const task = page.render({
				canvasContext: context,
				viewport,
				canvas
			});

			renderTaskRef.current = task;

			try {
				await task.promise;
			} catch (error) {
				if (
					!(error instanceof Error && error.name === 'RenderingCancelledException') &&
					!cancelled
				) {
					console.error(error);
				}
			} finally {
				if (renderTaskRef.current === task) {
					renderTaskRef.current = null;
				}
			}
		};

		renderPage();

		return () => {
			cancelled = true;
			renderTaskRef.current?.cancel();
		};

	}, [pdfDoc, scale]);

	const resumeName = resumeFilename;

	const zoomIn = async () => {
		for(let i = 0; i < 10; i++) {
			setScale(prevScale => Math.min(prevScale + values[i], 3));
			await sleep(10);
		}
	};

	const zoomOut = async () => {
		for(let i = 9; i >= 0; i--) {
			setScale(prevScale => Math.max(prevScale - values[i], 0.3));
			await sleep(10);
		}
	};

	const zoomReset = async () => {
		if (scale < 1) {
			const rounded = Math.round((1 - scale) * 100) / 100;
			const values = easeIn(rounded);
			for(let i = 0; i < 10; i++) {
				setScale(prevScale => prevScale + values[i]);
				await sleep(10);
			}
		} else {
			const rounded = Math.round((scale - 1) * 100) / 100;
			const values = easeIn(rounded);
			//console.log("put in: ", rounded, " got out: ", values)
			for(let i = 9; i >= 0; i--) {
				setScale(prevScale => prevScale - values[i]);
				await sleep(10);
			}
		}
		setScale(1);
	};

	return (
		<>
			<div className='bg-linear-to-t from-black/50 to-black/20 z-10 flex flex-col lg:flex-row justify-center items-center py-2 lg:p-1.5' id='pdf-controls'>
				<div>
					<button className='hidden lg:block lg:w-22 lg:p-3 lg:mr-3 opacity-0'>Reset</button> {/* spacer not actually a real element */}
				</div>
				<div id="zoom-controls" className='mx-2 lg:mx-0 lg:min-w-0'>
					<button onClick={zoomOut} className='p-1 lg:p-3 hover:brightness-125 hover:bg-white/10 cursor-pointer'>Zoom Out</button>
					<div className='inline-block w-16 text-center mx-2 lg:mx-3 bg-purple-300/10 text-[#b9b1c4]'>{Math.round(scale * 100)}%</div>
					<button onClick={zoomIn} className='p-1 lg:p-3 hover:brightness-125 hover:bg-white/10 cursor-pointer'>Zoom In</button>
				</div>
				<div>
					<button onClick={zoomReset} className={`lg:w-22 mt-2 px-2 lg:mt-0 lg:p-3 lg:ml-3 transition-opacity text-sm hover:brightness-125 hover:bg-white/20 select-none ${scale == 1 ? 'opacity-0 disabled cursor-default':'opacity-80 cursor-pointer'}`}>↺ Reset</button>
				</div>
			</div>
			<div className='bg-black/30 overflow-x-auto w-full h-screen' id='pdf-container'>
				<canvas id='canvas' className=''></canvas>
			</div>
		</>
	)
}

export default Viewer
