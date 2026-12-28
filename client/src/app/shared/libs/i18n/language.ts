'use server'

import { COOKIE_NAME, defaultLanguage, languages, Language } from "@/app/shared/libs/i18n/config"
import { cookies } from "next/headers"

function isLanguage(value: string): value is Language {
    return (languages as readonly string[]).includes(value)
}

export async function getCurrentLanguage() {
    const cookiesStore = await cookies()

    const language = cookiesStore.get(COOKIE_NAME)?.value

    return language && isLanguage(language) ? language : defaultLanguage
}

export async function setLanguage(language: Language) {
    if (!isLanguage(language)) {
        throw new Error(`Unsupported language: ${language}`)
    }

    const cookiesStore = await cookies()

    return cookiesStore.set(COOKIE_NAME, language)
}
