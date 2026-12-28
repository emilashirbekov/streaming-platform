import { getCurrentLanguage } from "@/app/shared/libs/i18n/language";
import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async () =>{
    const language = await getCurrentLanguage()

    return {
        locale: language,
        messages: (await import(`../../../../../public/languages/${language}.json`)).default
    }
})