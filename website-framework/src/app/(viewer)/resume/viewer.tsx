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
		const page = await pdfDoc?.getPage(1);
		const canvas = document.getElementById("canvas")! as HTMLCanvasElement;
		const context = canvas.getContext("2d");
		if (!context) return;

		const resolutionScale = 2; // lowest = 2
		const viewport = page?.getViewport({ scale: scale * resolutionScale }); // resize the pdf image but not the canvas (you cannot have this bigger than the other one below)
		if (!viewport) return;                                    // use this to change pdf image resolution
		canvas.height = Math.floor(viewport.height);
		canvas.width = Math.floor(viewport.width);

		canvas.style.width = `${Math.floor(viewport.width)-800}px`; // use this to change pdf image size
                                                                    // do NOT use the same spec/variable to control both 
		const container = document.getElementById("pdf-container");
		if (!container) return;
		const containerHeight = parseInt(getComputedStyle(container).height, 10);
		const containerWidth = parseInt(getComputedStyle(container).width, 10);

		const mX = (containerWidth - parseInt(getComputedStyle(canvas).width, 10))/2;
		if (mX > 0) {
			canvas.style.marginLeft = `${mX}px`;
			canvas.style.marginRight = `${mX}px`;
		}

		const mY = (containerHeight - parseInt(getComputedStyle(canvas).height, 10))/2;
		if (mY > 0) {
			canvas.style.marginTop = `${mY}px`;
			canvas.style.marginBottom = `${mY}px`;
		}
			


		const renderContext = {
			canvasContext: context,
			viewport: viewport,
			canvas: canvas,
		};

		await page?.render(renderContext).promise
	}

	const resumeName = resumeFilename;

	return (
		<>
			<div className='border-4 bg-black border-green-500 sticky top-0 z-10' id='pdf-controls'>
				controls
			</div>
			<div className='border-4 bg-black border-pink-500 z-10' id='pdf-controls'>
				test
			</div>

			<div className='border-4 border-blue-500 bg-black overflow-x-auto w-full h-screen' id='pdf-container'>
				<canvas id='canvas' className='border-4 border-yellow-500 bg-green-500'></canvas>
			</div>
		</>
	)
}

export default Viewer
