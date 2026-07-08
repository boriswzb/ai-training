# AI 训练算力计算器

基于 DeepSeek-V3 / Qwen / LLaMA / Mistral / 华为昇腾的 **AI 训练算力需求计算器**。

## 功能

- **Dense / MoE 双模式**：支持传统稠密模型和混合专家模型
- **主流模型预设**：DeepSeek V2/V3/V4、Qwen2.5/Qwen3、LLaMA 3.1、Mistral、Mixtral、InternLM2.5、GLM4
- **硬件预设**：NVIDIA H800/H100/A100、华为昇腾 950DT/850E
- **完整计算**：参数量、FLOPs、显存分解、训练时间、并行建议、成本估算
- **论文锚点**：DeepSeek-V3 实测数据校准

## 快速开始

```bash
npm install
npm run dev
```

打开 http://localhost:3001

## 技术栈

- Next.js 16 + React 19 + TypeScript
- 纯前端计算（无后端依赖）
