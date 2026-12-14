// dsh-besson-tools 入口（宿主侧）：注册只读 HTTP 路由，供 Web 左栏面板读取。
//   /api/dsh-besson-tools/usage  → 工具调用统计（本机 ~/.dsh/storages/besson-tools/usage.json）
//   /api/dsh-besson-tools/index  → 面板「教程速查」离线数据（内置 DATA，不联网）
// 客户端模块（client.js）由 bundle patch 精确包名行 name: 'dsh-besson-tools' 触发发现；
// 宿主侧不注册工具（11 个工具由 cordis.patch.yml 的 11 个组件行分别注册，避免重复注册）。
import { getUsage, getTutorialIndex } from '../besson-tools.mjs';

const ROUTES = [
  { path: '/api/dsh-besson-tools/usage', build: getUsage },
  { path: '/api/dsh-besson-tools/index', build: getTutorialIndex },
];

export function apply(ctx) {
  ctx.inject(['webServer'], (sctx) => {
    sctx.effect(() => {
      const webServer = sctx.get('webServer');
      const disposers = ROUTES.map(({ path, build }) => webServer.register({
        kind: 'exact',
        path,
        handler: async (req, res) => {
          let body;
          try { body = build(); } catch (e) { body = { error: String((e && e.message) || e) }; }
          const json = JSON.stringify(body);
          res.statusCode = 200;
          res.setHeader('content-type', 'application/json; charset=utf-8');
          res.setHeader('cache-control', 'no-store');
          res.end(json);
        },
      }));
      return () => { for (const d of disposers) { try { if (typeof d === 'function') d(); } catch {} } };
    }, 'besson-tools: panel data bridges');
  });
}
