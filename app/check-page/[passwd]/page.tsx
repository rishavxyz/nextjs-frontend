import { slog } from "@/lib/utils"
import { redirect } from "next/navigation"
import Homepage from "./homepage"

export default async function Page(
    props: {
        params: Promise<{ passwd: string }>
    }
) {
    const { passwd } = await props.params

    slog("I", "passwd:", passwd)

    if (passwd != encodeURI("playzhub-v4-2025")) {
        return redirect("/")
    }

    return <>
        <Homepage />
    </>
}