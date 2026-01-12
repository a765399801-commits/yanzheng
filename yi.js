export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'POST') {
      return new Response('OK', { status: 200 })
    }

    const data = await request.json()
    console.log('EMQX:', data)

    // 这里就是“永久保存”的入口
    // 后面你可以换成数据库 / KV

    return new Response('ok', { status: 200 })
  }
}
