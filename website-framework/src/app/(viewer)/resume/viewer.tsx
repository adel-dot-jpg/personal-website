'use client'
import React, { useState, useEffect } from 'react'
import * as pdfjs from 'pdfjs-dist';
import fs from 'fs';

const Viewer = async () => {
	//pdfjs.GlobalWorkerOptions.workerSrc = "//mozilla.github.io/pdf.js/build/pdf.worker.js";
	pdfjs.GlobalWorkerOptions.workerSrc = "//cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
	const [pdfDoc, setPdfDoc] = useState<pdfjs.PDFDocumentProxy | null>(null);
	const [pgNum, setPgNum] = useState(1);
	const [scale, setScale] = useState(1.0);

	useEffect(() => {
		if(pdfDoc) {
			renderPage()
		}
	}, [pdfDoc, pgNum, scale]);

	const renderPage = async() => {
		const page = await pdfDoc?.getPage(1);
		const canvas = document.getElementById("canvas")! as HTMLCanvasElement;
		const context = canvas.getContext("2d");
		if (!context) return;

		const viewport = page?.getViewport({ scale });
		if (!viewport) return;
		canvas.height = viewport.height;
		canvas.width = viewport.width;

		const renderContext = {
			canvasContext: context,
			viewport: viewport,
			canvas: canvas,
		};

		await page?.render(renderContext).promise
	}

	// check Public for the resume pdf
	const whitespace_exp: RegExp = /\s+\g/;
	const resume_exp: RegExp = /^adel_resume_.*\.pdf$/;
	const files: string[] = await fs.readdirSync("../../../../public");
	const resumeName = 
			files.filter((filename) => 
				filename.toLowerCase().replace(whitespace_exp, '')
			).filter((cleanedfilename) =>
				resume_exp.test(cleanedfilename)
			)[0]

	try {
		const loadingTask = pdfjs.getDocument(resumeName);
		const pdf = await loadingTask.promise;
		setPgNum(1);
		setPdfDoc(pdf);
	} catch(error) {
		console.error("failed to load resume pdf")
		alert("error loading pdf file");
	}

	return (
		<>
			<div className='' id='pdf-controls'>
				controls
			</div>

			<div className='' id='pdf-container'>
				<canvas id='canvas'></canvas>
			</div>
		</>
	)
}

export default Viewer
