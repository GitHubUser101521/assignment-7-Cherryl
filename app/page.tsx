
import { Banner, Tuition, Notification } from '@/components/Components'

function page() {
    return (
        <div style={{ padding: '2rem 6rem', background: "#f4f4f4", minHeight: "100vh" }}>
            <Banner />

            <div className='flex gap-4'>
                <Tuition />

                <Notification />
            </div>
        </div>
    )
}

export default page