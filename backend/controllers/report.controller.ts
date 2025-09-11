import { Request, Response } from "express";
import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import { KeyMetrics } from "../types";
import { Database } from "../config/db";

export const generateReport = async (req: Request, res: Response) => {
  try {
    const { data, reportType, dateRange, params } = req.body as {
      data: KeyMetrics;
      reportType: string;
      dateRange: { start: string; end: string };
      params: any;
    };

    const userId = req.user?.id || 1; // adjust according to auth middleware

    // Ensure reports folder exists
    const reportsDir = path.join(__dirname, "../../uploads/reports");
    if (!fs.existsSync(reportsDir))
      fs.mkdirSync(reportsDir, { recursive: true });

    const fileName = `report_${Date.now()}.pdf`;
    const filePath = path.join(reportsDir, fileName);

    // Generate PDF
    const doc = new PDFDocument({ margin: 30 });
    const writeStream = fs.createWriteStream(filePath);
    doc.pipe(writeStream);

    // Header
    doc.fontSize(20).text("Dashboard Report", { align: "center" });
    doc.moveDown(2);

    // Render sections
    for (const [section, items] of Object.entries(data)) {
      doc.fontSize(16).text(section.toUpperCase());
      doc.moveDown(0.5);

      // Table header
      doc.font("Helvetica-Bold").text("Label", 50, doc.y);
      doc.text("Value", 300, doc.y);
      doc.moveDown(0.5);
      doc.font("Helvetica");

      // Table rows
      items.forEach((item: any) => {
        doc.text(item.label, 50, doc.y);
        doc.text(item.value, 300, doc.y);
        doc.moveDown(0.5);
      });

      doc.moveDown();
    }

    doc.end();

    // Wait for PDF file to finish writing
    await new Promise<void>((resolve, reject) => {
      writeStream.on("finish", () => resolve());
      writeStream.on("error", (err) => reject(err));
    });

    const stats = fs.statSync(filePath);

    // Save report info in DB via service
    const report = await Database.saveReportToDB(
      fileName,
      reportType,
      filePath,
      stats.size,
      userId,
      params,
      dateRange
    );

    res.json({ success: true, report });
  } catch (error: any) {
    console.error(error);
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to generate report",
        error: error.message,
      });
  }
};
