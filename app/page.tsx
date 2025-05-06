"use client";

import { Button } from "@/components/ui/button";
import { usdFormatter } from "./usdFormatter";
import dayjs from "dayjs";
import { formatDateWithYear, formatShortDate } from "./utils";
import {
  formatDate,
  getLatestWorkWeek,
  nullthrows,
  standardizeWorkWeeks,
  StandardWorkWeek,
} from "./workweek";

type LineItem = {
  kind: "line";
  description: string;
  hoursWorked: number;
  rate: number;
};

type Invoice = {
  lines: (LineItem | StandardWorkWeek)[];
  date: Date;
  num: number;
  rate: number;
  status?: "done";
};

function lines(...args: (LineItem | StandardWorkWeek)[]) {
  return args;
}

// note: check nums

const INVOICES: Invoice[] = [];

export default function InvoicePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <div className="mb-4 print:hidden">
        <Button
          onClick={handlePrint}
          className="bg-primary hover:bg-primary/90"
        >
          Print Invoice
        </Button>
      </div>

      {INVOICES.filter((x) => x.status !== "done").map((invoice, i) => (
        <Invoice invoice={invoice} key={i} />
      ))}
    </>
  );
}

export function Invoice({ invoice }: { invoice: Invoice }) {
  const totalHours = invoice.lines
    .map((line) => {
      return line.hoursWorked;
    })
    .reduce((acc, x) => acc + x, 0);
  const total = totalHours * invoice.rate;

  return (
    <section
      style={{ display: "flex", flexDirection: "column" }}
      className="mx-auto max-w-[8.5in] bg-white p-8 shadow-md print:shadow-none print:p-0 relative"
    >
      {/* Top border */}
      <div className="border-t-2 border-primary mb-4"></div>

      {/* Header */}
      <div className="mb-12">
        <h1 className="text-2xl font-medium text-primary">KEVIN CHAVEZ</h1>
      </div>

      {/* Invoice Title */}
      <div className="mb-8">
        <h2 className="text-3xl font-normal text-gray-700">INVOICE</h2>
      </div>

      {/* Two-column layout */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2.5fr" }}>
        {/* Left column - Sender info */}
        <div>
          <p className="font-bold">Kevin Emmanuel</p>
          <p className="font-bold">Hernandez Chavez</p>
          <p>Av. Prol. Colon #680,</p>
          <p>Interior #112</p>
          <p>Tlaquepaque, Jalisco,</p>
          <p>Mexico 45609</p>
          <p className="mt-4 text-primary">
            <a href="tel:+19292242839">+1 929 224 2839</a>
          </p>
          <p className="text-primary">
            <a href="mailto:keh222@cornell.edu">keh222@cornell.edu</a>
          </p>
        </div>

        {/* Right column - Bill To and Table */}
        <div>
          {/* Bill To section */}
          <div className="mb-8">
            <p className="font-bold">Bill To:</p>
            <p className="font-bold">Scale AI, Inc.</p>
            <p>650 Townsend St.</p>
            <p>San Francisco, CA 94103</p>

            <p className="mt-6">
              Services performed for{" "}
              {invoice.lines.filter((line) => line.kind === "workweek").length}{" "}
              weeks ending{" "}
              {formatDate(
                nullthrows(
                  getLatestWorkWeek(
                    invoice.lines.filter((line) => line.kind === "workweek")
                  )
                ).friday
              )}
              , 2024
            </p>

            <p className="mt-6">Invoice Number: #{invoice.num}</p>
            <p>Date: {formatDateWithYear(invoice.date)}</p>
          </div>

          {/* Invoice Table */}
          <div className="mb-8">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="bg-primary text-white p-2 text-left">
                    Description
                  </th>
                  <th className="bg-primary text-white p-2 text-right">
                    Hours
                  </th>
                  <th className="bg-primary text-white p-2 text-right">Rate</th>
                  <th className="bg-primary text-white p-2 text-right">Cost</th>
                </tr>
              </thead>
              <tbody>
                {invoice.lines.map((line, i) => {
                  const description =
                    line.kind === "line"
                      ? line.description
                      : `Week ending ${formatShortDate(line.friday)}`;

                  return (
                    <tr className="border-b border-gray-200" key={i}>
                      <td className="p-2">{description}</td>
                      <td className="p-2 text-right">{line.hoursWorked}</td>
                      <td className="p-2 text-right">
                        US{usdFormatter.format(invoice.rate)}
                      </td>
                      <td className="p-2 text-right">
                        US
                        {usdFormatter.format(line.hoursWorked * invoice.rate)}
                      </td>
                    </tr>
                  );
                })}

                <tr>
                  <td className="p-2 font-bold">Total</td>
                  <td className="p-2 text-right font-bold">{totalHours}</td>
                  <td className="p-2 text-right font-bold"></td>

                  <td className="p-2 text-right font-bold">
                    US{usdFormatter.format(total)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Footer text */}
          <div>
            <p className="mb-4">
              Thank you for your business. Do let me know if anything is not in
              order.
            </p>
            <p className="mb-4">Sincerely,</p>
            <p>Kevin Chavez</p>
          </div>
        </div>
      </div>

      <div style={{ flexGrow: 1 }}></div>

      {/* Bottom border */}
      <div className="border-t-2 border-primary mt-12"></div>
    </section>
  );
}
