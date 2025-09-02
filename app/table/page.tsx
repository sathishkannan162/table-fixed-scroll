import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { dummyTableData } from "@/lib/data/dummyTableData";

export default function Page() {
  return (
    <div className="max-w-[1400px] mx-auto">
      <header className="sticky z-20 top-0 flex h-16  items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 bg-gray-300 w-full">
        <div className="flex items-center gap-2 px-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#">
                  Building Your Application
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Data Fetching</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <SidebarProvider className="">
        <AppSidebar />
        <div className=" px-4 bg-gray-100 w-[calc(100%-255px)] h-[1800px]">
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
          <div className="overflow-x-auto block-table">
            <table className="bg-white border-collapse border border-gray-300">
              <thead className="">
                <tr className="flex">
                  {Array.from({ length: 20 }, (_, i) => (
                    <th
                      key={i}
                      className="border-y first:border-r border-gray-300 py-2 bg-gray-50 first:pl-4  first:w-[180px] w-[120px] shrink-0 first:text-left text-right"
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
                          className="border-b first:border-r border-gray-300 py-2 bg-gray-50 first:pl-4  first:w-[180px] w-[120px] shrink-0 first:text-left text-right"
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
        <SidebarInset></SidebarInset>
      </SidebarProvider>
    </div>
  );
}
