'use client'
import React, { useState, useEffect } from 'react'
import { resumeFilename } from './resume-filename';

const Viewer = () => {
	const [pdfDoc, setPdfDoc] = useState<any>(null);
	const [scale, setScale] = useState(1.0);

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
		if(pdfDoc) {
			renderPage()
		}
	}, [pdfDoc, scale]);

	const renderPage = async() => {
		console.log("here: ", scale);
		const page = await pdfDoc?.getPage(1);
		const canvas = document.getElementById("canvas")! as HTMLCanvasElement;
		const container = document.getElementById("pdf-container");
		if (!container) return;
		const context = canvas.getContext("2d");
		if (!context) return;

		canvas.style.width = `${scale * parseInt(getComputedStyle(container).height, 10)}px`;

		const resolutionScale = Math.floor(parseInt(getComputedStyle(canvas).width, 10) / 2000) + 3; // lowest = 3
		const viewport = page?.getViewport({ scale: resolutionScale }); // resize the pdf image but not the canvas (you cannot have this bigger than the other one below)
		if (!viewport) return;                                                  // use this to change pdf image resolution
		canvas.height = Math.floor(viewport.height);
		canvas.width = Math.floor(viewport.width);

		//canvas.style.width = `${Math.floor(viewport.width)}px`; // use this to change pdf image size
		// do NOT use the same spec/variable to control both 
		const containerHeight = parseInt(getComputedStyle(container).height, 10);
		const containerWidth = parseInt(getComputedStyle(container).width, 10);

		const mX = (containerWidth - parseInt(getComputedStyle(canvas).width, 10))/2;
		if (mX > 0) {
			canvas.style.marginLeft = `${mX}px`;
			canvas.style.marginRight = `${mX}px`;
		} else {
			canvas.style.marginLeft = "0px";
			canvas.style.marginRight = "0px";
		}

		const mY = (containerHeight - parseInt(getComputedStyle(canvas).height, 10))/2;
		if (mY > 0) {
			canvas.style.marginTop = `${mY}px`;
			canvas.style.marginBottom = `${mY}px`;
		} else {
			canvas.style.marginTop = "0px";
			canvas.style.marginBottom = "0px";
		}
			


		const renderContext = {
			canvasContext: context,
			viewport: viewport,
			canvas: canvas,
		};

		await page?.render(renderContext).promise
	}

	const resumeName = resumeFilename;

	const zoomIn = () => {
		setScale(prevScale => Math.min(prevScale + 0.1, 3));
	};

	const zoomOut = () => {
		setScale(prevScale => Math.max(prevScale - 0.1, 0.3));
	};

	const zoomReset = () => {
		setScale(1);
	};

	return (
		<>
			<div className='border-0 bg-linear-to-t from-black/50 to-black/20 border-green-500 z-10 flex flex-row justify-center items-center p-1.5' id='pdf-controls'>
				<div>
					<button className='border-0 border-orange-400 w-22 p-3 mr-3 opacity-0'>Reset</button>
				</div>
				<div id="zoom-controls" className='border-0 border-purple-500 w-fit'>
					<button onClick={zoomOut} className='border-0 border-red-500 p-3 hover:brightness-125 hover:bg-white/10 cursor-pointer'>Zoom Out</button>
					<div className='border-0 border-amber-300 inline-block w-16 text-center mx-3 bg-purple-300/10 text-[#b9b1c4]'>{Math.round(scale * 100)}%</div>
					<button onClick={zoomIn} className='border-0 border-red-500 p-3 hover:brightness-125 hover:bg-white/10 cursor-pointer'>Zoom In</button>
				</div>
				<div>
					<button onClick={zoomReset} className={`border-0 border-orange-400 w-22 p-3 ml-3 transition-opacity text-sm hover:brightness-125 hover:bg-white/20 ${scale == 1 ? 'opacity-0 disabled cursor-default':'opacity-80 cursor-pointer'}`}>↺ Reset</button>
				</div>
			</div>
			<div className='border-0 border-blue-500 bg-black/30 backdrop-blur-2xl overflow-x-auto w-full h-screen' id='pdf-container'>
				<canvas id='canvas' className='border-0 border-yellow-500 bg-green-500'></canvas>
			</div>
		</>
	)
}

export default Viewer
