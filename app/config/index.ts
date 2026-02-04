import {z} from "zod";

const envVars = z.object({
    PUBLIC_SUPABASE_URL: z.string(),
    PUBLIC_SUPABASE_KEY: z.string()
})

declare global {
    namespace NodeJS {
        interface ProcessEnv extends z.infer<typeof envVars> {}
    }
}

