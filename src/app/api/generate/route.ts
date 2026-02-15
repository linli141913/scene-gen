// ── Edge Runtime for Vercel (no 10s timeout) ──
export const runtime = 'edge';

export async function POST(req: Request) {
    // ── Read API Key from request header ──
    const apiKey = req.headers.get('x-api-key');

    if (!apiKey) {
        return new Response(
            JSON.stringify({ error: '请先在右上角设置中填入你的 Google API Key。' }),
            { status: 403, headers: { 'Content-Type': 'application/json' } }
        );
    }

    try {
        const body = await req.json();
        const { prompt, imageBase64 } = body as {
            prompt: string;
            imageBase64?: string;
        };

        if (!prompt?.trim()) {
            return new Response(
                JSON.stringify({ error: '请提供场景描述 (prompt)。' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        // ── Call Google Imagen 3 API ──
        const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-001:predict';

        const requestBody = {
            instances: [
                {
                    prompt,
                    ...(imageBase64 ? { image: { bytesBase64Encoded: imageBase64 } } : {}),
                },
            ],
            parameters: {
                sampleCount: 1,
                aspectRatio: '1:1',
                personGeneration: 'dont_allow',
            },
        };

        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey,
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('[Imagen API Error]', response.status, errorText);

            const msg = response.status === 403 || response.status === 401
                ? 'API Key 无效或没有权限，请检查后重试。'
                : `Imagen API 调用失败 (${response.status})，请稍后重试。`;

            return new Response(
                JSON.stringify({ error: msg }),
                { status: response.status, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const data = await response.json();

        const predictions = data.predictions;
        if (!predictions || predictions.length === 0) {
            return new Response(
                JSON.stringify({ error: 'API 未返回生成结果，请稍后重试。' }),
                { status: 500, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const generatedImageBase64 = predictions[0].bytesBase64Encoded;
        if (!generatedImageBase64) {
            return new Response(
                JSON.stringify({ error: 'API 返回数据格式异常。' }),
                { status: 500, headers: { 'Content-Type': 'application/json' } }
            );
        }

        return new Response(
            JSON.stringify({
                image: `data:image/png;base64,${generatedImageBase64}`,
                mimeType: predictions[0].mimeType || 'image/png',
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
        );

    } catch (error) {
        console.error('[Generate Route Error]', error);
        return new Response(
            JSON.stringify({ error: '服务器内部错误，请稍后重试。' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }
}
