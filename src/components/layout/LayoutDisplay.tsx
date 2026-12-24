"use client"
import  Sidebar  from "@/components/layout/Sidebar"
import MobileSidebar from "./MobileSidebar"
import TopBar from "@/components/layout/TopBar";
import PageContainer from "./PageContainer";


export default function LayoutDisplay() {
    return (
        <div className="mt-14">
            <PageContainer>
                <h1>Layout Display</h1>

                <TopBar title="hello" onMenuClick={() => {}} onSignOut={() => {}} user={{  name: "John Doe", email: "jdjdjdj@mail.com" }} />
                <MobileSidebar open={false} onClose={() => {}} conversations={[]} />
                <Sidebar conversations={[]} />
            </PageContainer>
        </div>
    )
}

