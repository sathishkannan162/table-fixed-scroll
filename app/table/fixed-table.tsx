"use client";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { dummyTableData } from "@/lib/data/dummyTableData";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

export function FixedTable() {
  const { open } = useSidebar();
  const headerRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleTableScroll = () => {
      if (headerRef.current && tableRef.current) {
        headerRef.current.scrollLeft = tableRef.current.scrollLeft;
      }
    };

    const handleHeaderScroll = () => {
      if (headerRef.current && tableRef.current) {
        tableRef.current.scrollLeft = headerRef.current.scrollLeft;
      }
    };

    if (tableRef.current) {
      tableRef.current.addEventListener("scroll", handleTableScroll);
    }

    if (headerRef.current) {
      headerRef.current.addEventListener("scroll", handleHeaderScroll);
    }

    return () => {
      if (tableRef.current) {
        tableRef.current.removeEventListener("scroll", handleTableScroll);
      }
      if (headerRef.current) {
        headerRef.current.removeEventListener("scroll", handleHeaderScroll);
      }
    };
  }, []);
  return (
    <div
      className={cn(
        "px-4 bg-gray-100 w-[calc(100%-256px)] h-[1800px]",
        !open && "w-[calc(100%-48px)]",
        "transition-[width] ease-linear duration-200"
      )}
    >
      <div className="flex gap-2 bg-gray-200 sticky top-16 w-full z-10">
        <div className="flex  items-center">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
        </div>
        <div>Fixed header table</div>
      </div>
      <div className="h-20"></div>

      {/*Fixed Header */}
      <div
        ref={headerRef}
        className="sticky z-20 top-[92px] font-bold overflow-x-auto w-full no-scroll"
      >
        <div className="flex">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="border-y first:sticky first:left-0 first:border-r border-gray-300 py-2 bg-gray-50 first:pl-4  first:w-[180px] w-[120px] shrink-0 first:text-left text-right"
            >
              Column {i + 1}
            </div>
          ))}
        </div>
      </div>
      <div ref={tableRef} className="overflow-x-auto block-table">
        <table className="bg-white   border-gray-300">
          <thead className="sr-only">
            <tr className="flex">
              {Array.from({ length: 20 }, (_, i) => (
                <th
                  key={i}
                  className="border-y first:sticky first:left-0 first:border-r border-gray-300 py-2 bg-gray-50 first:pl-4  first:w-[180px] w-[120px] shrink-0 first:text-left text-right"
                >
                  Column {i + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dummyTableData.map((row, index) => {
              const columns = [
                "column1",
                "column2",
                "column3",
                "column4",
                "column5",
                "column6",
                "column7",
                "column8",
                "column9",
                "column10",
                "column11",
                "column12",
                "column13",
                "column14",
                "column15",
                "column16",
                "column17",
                "column18",
                "column19",
                "column20",
              ];
              return (
                <tr key={index} className="flex">
                  {columns.map((col, index) => (
                    <td
                      key={index}
                      className="first:sticky first:left-0 border-b first:border-r border-gray-300 py-2 bg-gray-50 first:pl-4  first:w-[180px] w-[120px] shrink-0 first:text-left text-right"
                    >
                      {row[col as keyof typeof row]}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
