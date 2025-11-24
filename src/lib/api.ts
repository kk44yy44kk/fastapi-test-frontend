const backend_url = "http://127.0.0.1:8000"


type ApiError = {
    error_message: string
}

type ApiErrorRaw = {
    detail: string
}

const error_parse = (err: ApiErrorRaw): ApiError => {
    return {
        error_message: (!err.detail.startsWith("u:")) ? err.detail : err.detail.slice(2)
    }
}

export const is_error = (x: any): x is ApiError =>  {
    return "error_message" in x
}

type Endpoint = "prog/run" | "prog/list" | "notif/list" | "notif/edit" | "auth/login"

const api_fetch = async (endpoint: Endpoint, headers: HeadersInit, body: BodyInit, secret: boolean = false): Promise<ApiError | any> => {
    const url = `${backend_url}/api/${endpoint}`
    const resp = await fetch(url, {
        method: "POST",
        headers: headers,
        body: body,
    })
    const json = await resp.json()
    const log: { [key: string]: any } = {
        url: url,
        headers: headers,
        resp_text: json,
    }
    if (!secret) {
        log["body"] = body
    }
    if (!resp.ok) {
        console.error("fetch from api:", log)
        return error_parse(json)
    }
    console.log("fetch from api:", log)
    return json
}

export const api_request = async (endpoint: Endpoint, args: any, token: string) => {
    const headers = {
        "accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
    }
    return await api_fetch(endpoint, headers, JSON.stringify(args))
}

export const api_login = async (name: string, password: string) => {
    const headers = {
        "Content-Type": "application/x-www-form-urlencoded",
        "accept": "application/json"
    }
    const body = `username=${name}&password=${password}`
    return api_fetch("auth/login", headers, body)

}