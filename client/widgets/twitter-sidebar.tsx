import { SidebarProvider } from "@/shared/ui/kit/sidebar"
import { AppSidebar } from "@/shared/ui/kit/AppSidebar"

export default function TwitterSidebar() {
  return (
    <SidebarProvider className="max-w-72">
      <AppSidebar />
    </SidebarProvider>
  )
}
