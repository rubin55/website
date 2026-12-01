---
tags: [note, command, howto]
title: Llama CLI user guide
description: A full guide to the llama.cpp llama-cli tool. It covers model download, adapters, chat templates, input and output, generation, context, sampling, repetition control and other advanced parameters.
created: 2026-03-29T14:01:36+02:00
updated: 2026-07-09T16:27:57+02:00
---

A comprehensive guide to using the llama-cli command-line tool for text generation and chat conversations with Large Language Models.

## llama-cli Version

This guide is current for version: 6310 (c8d0d14e)

- [Llama CLI User Guide](#llama-cli-user-guide)
  - [llama-cli Version](#llama-cli-version)
  - [Quick Start](#quick-start)
    - [Basic Commands](#basic-commands)
  - [Usage](#usage)
    - [Essential Parameters](#essential-parameters)
    - [Basic Info and Logging](#basic-info-and-logging)
    - [Model Download Options](#model-download-options)
    - [Model Adapters](#model-adapters)
    - [Chat Configuration](#chat-configuration)
      - [Available Built-in Chat Templates](#available-built-in-chat-templates)
    - [Input/Output Control](#inputoutput-control)
    - [Text Generation Parameters](#text-generation-parameters)
      - [Basic Generation Control](#basic-generation-control)
      - [Context Management](#context-management)
    - [Sampling and Creativity Control](#sampling-and-creativity-control)
      - [Temperature and Randomness](#temperature-and-randomness)
      - [Token Selection Methods](#token-selection-methods)
      - [Repetition Control](#repetition-control)
    - [Advanced Sampling](#advanced-sampling)
      - [DRY (Don't Repeat Yourself) Sampling](#dry-dont-repeat-yourself-sampling)
      - [Mirostat Sampling](#mirostat-sampling)
    - [Performance and Hardware](#performance-and-hardware)
      - [CPU Configuration](#cpu-configuration)
      - [GPU Configuration](#gpu-configuration)
      - [GPU Split Modes](#gpu-split-modes)
    - [Memory Management](#memory-management)
      - [NUMA Options](#numa-options)
  - [Advanced Features](#advanced-features)
    - [Structured Generation](#structured-generation)
    - [Reasoning and Thinking](#reasoning-and-thinking)
    - [Caching](#caching)
    - [Logging and Debugging](#logging-and-debugging)
  - [Environment Variables](#environment-variables)
  - [More Examples](#more-examples)
  - [Tips for Beginners](#tips-for-beginners)
  - [Common Issues and Solutions](#common-issues-and-solutions)
    - [Performance Issues](#performance-issues)
    - [Generation Quality](#generation-quality)
    - [Model Loading](#model-loading)

## Quick Start

### Basic Commands

```bash
# Simple chat
llama-cli -m your_model.gguf -p "I believe the meaning of life is"

# Get help
llama-cli --help

# Check version
llama-cli --version
```

## Usage

### Essential Parameters

| Parameter | Description | Example |
|-----------|-------------|---------|
| `-m, --model` | Path to your model file | `-m models/llama-2-7b.gguf` |
| `-p, --prompt` | Initial prompt text | `-p "Hello, how are you?"` |
| `-n, --predict` | Number of tokens to generate | `-n 100` |
| `-sys, --system-prompt` | System message for chat | `-sys "You are a helpful AI"` |
| `-c, --ctx-size` | Context window size | `4096` |

### Basic Info and Logging

| Parameter | Description | Default |
|-----------|-------------|---------|
| `-h, --help` | Show help and exit | - |
| `--version` | Show version information | - |
| `-v, --verbose` | Enable verbose logging | `false` |

### Model Download Options

| Parameter | Description | Example |
|-----------|-------------|---------|
| `--hf-repo` | Hugging Face repository | `--hf-repo unsloth/phi-4-GGUF:q4_k_m` |
| `--hf-file` | Specific file in HF repo | `--hf-file model-q4_k_m.gguf` |
| `--hf-token` | HF access token | `--hf-token your_token_here` |
| `--offline` | Use cached models only | `--offline` |

### Model Adapters

| Parameter | Description |
|-----------|-------------|
| `--lora` | Add LoRA adapter |
| `--lora-scaled` | Add LoRA with custom scaling |
| `--control-vector` | Add control vector |

### Chat Configuration

| Parameter | Description | Default |
|-----------|-------------|---------|
| `-cnv, --conversation` | Enable conversation mode | Auto-enabled for chat models |
| `-no-cnv, --no-conversation` | Disable conversation mode | `false` |
| `-i, --interactive` | Interactive mode | `false` |
| `-if, --interactive-first` | Wait for input immediately | `false` |
| `-st, --single-turn` | Single conversation turn | `false` |
| `--jinja` | Use jinja template for chat | disabled |
| `--chat-template` | set custom jinja chat template | template taken from model |
| `--chat-template-file` | set custom jinja chat template file | template taken from model |


#### Available Built-in Chat Templates

List here: https://github.com/ggml-org/llama.cpp/tree/master/models/templates

### Input/Output Control

| Parameter | Description |
|-----------|-------------|
| `--in-prefix` | Prefix for user inputs |
| `--in-suffix` | Suffix for user inputs |
| `--in-prefix-bos` | Add BOS token to input prefix |
| `-r, --reverse-prompt` | Stop generation at specific text |

### Text Generation Parameters

#### Basic Generation Control

| Parameter | Description | Default | Range |
|-----------|-------------|---------|-------|
| `-n, --predict` | Tokens to generate | `-1` (infinite) | Any integer |
| `--keep` | Tokens to keep from prompt | `0` | `0` to context size |
| `--ignore-eos` | Ignore end-of-stream token | `false` | - |

#### Context Management

| Parameter | Description | Default |
|-----------|-------------|---------|
| `-c, --ctx-size` | Context window size | `4096` |
| `--no-context-shift` | Disable context shifting | `false` |
| `-b, --batch-size` | Logical batch size | `2048` |
| `-ub, --ubatch-size` | Physical batch size | `512` |

### Sampling and Creativity Control

#### Temperature and Randomness

| Parameter | Description | Default | Recommended Range |
|-----------|-------------|---------|-------------------|
| `--temp` | Temperature (creativity) | `0.8` | `0.1-2.0` |
| `-s, --seed` | Random seed | `-1` (random) | Any integer |
| `--dynatemp-range` | Dynamic temperature range | `0.0` | `0.0-1.0` |

#### Token Selection Methods

| Parameter | Description | Default | Range |
|-----------|-------------|---------|-------|
| `--top-k` | Top-K sampling | `40` | `1-100` |
| `--top-p` | Top-P (nucleus) sampling | `0.9` | `0.0-1.0` |
| `--min-p` | Min-P sampling | `0.1` | `0.0-1.0` |
| `--typical` | Locally typical sampling | `1.0` | `0.0-1.0` |

#### Repetition Control

| Parameter | Description | Default |
|-----------|-------------|---------|
| `--repeat-penalty` | Repetition penalty | `1.0` |
| `--repeat-last-n` | Tokens to consider for penalty | `64` |
| `--presence-penalty` | Presence penalty | `0.0` |
| `--frequency-penalty` | Frequency penalty | `0.0` |

### Advanced Sampling

#### DRY (Don't Repeat Yourself) Sampling

| Parameter | Description | Default |
|-----------|-------------|---------|
| `--dry-multiplier` | DRY sampling strength | `0.0` |
| `--dry-base` | DRY base value | `1.75` |
| `--dry-allowed-length` | Allowed repetition length | `2` |

#### Mirostat Sampling

| Parameter | Description | Default |
|-----------|-------------|---------|
| `--mirostat` | Mirostat mode (0/1/2) | `0` |
| `--mirostat-lr` | Learning rate | `0.1` |
| `--mirostat-ent` | Target entropy | `5.0` |

### Performance and Hardware

#### CPU Configuration

| Parameter | Description | Default |
|-----------|-------------|---------|
| `-t, --threads` | CPU threads for generation | `-1` (auto) |
| `-tb, --threads-batch` | CPU threads for batching | Same as `--threads` |
| `--cpu-mask` | CPU affinity mask | `""` |
| `--cpu-range` | CPU range for affinity | - |

#### GPU Configuration

| Parameter | Description | Default |
|-----------|-------------|---------|
| `-ngl, --gpu-layers` | Layers to offload to GPU | `0` |
| `-sm, --split-mode` | GPU split mode | `layer` |
| `-mg, --main-gpu` | Primary GPU index | `0` |
| `-ts, --tensor-split` | GPU memory distribution | - |

#### GPU Split Modes

- `none`: Single GPU only
- `layer`: Split by layers (recommended)
- `row`: Split by tensor rows

### Memory Management

| Parameter | Description |
|-----------|-------------|
| `--mlock` | Keep model in RAM |
| `--no-mmap` | Disable memory mapping |
| `--numa` | NUMA optimizations |

#### NUMA Options

- `distribute`: Spread across all nodes
- `isolate`: Use current node only
- `numactl`: Use numactl CPU map

## Advanced Features

### Structured Generation

| Parameter | Description | Example |
|-----------|-------------|---------|
| `--grammar` | BNF grammar constraint | `--grammar "root ::= [a-z]+"` |
| `--grammar-file` | Grammar from file | `--grammar-file grammar.bnf` |
| `-j, --json-schema` | JSON schema constraint | `-j '{"type": "object"}'` |
| `--json-schema-file` | JSON schema from file | `--json-schema-file schema.json` |

### Reasoning and Thinking

| Parameter | Description | Options |
|-----------|-------------|---------|
| `--reasoning-format` | Thought extraction format | `none`, `deepseek`, `auto` |
| `--reasoning-budget` | Thinking token budget | `-1` (unlimited), `0` (disabled) |

### Caching

| Parameter | Description |
|-----------|-------------|
| `--prompt-cache` | Cache file for prompts |
| `--prompt-cache-all` | Cache user input and generations |
| `--prompt-cache-ro` | Read-only cache mode |

### Logging and Debugging

| Parameter | Description |
|-----------|-------------|
| `--log-file` | Log to file |
| `--log-colors` | Colored logging |
| `--log-timestamps` | Timestamp in logs |
| `--log-verbosity` | Verbosity level |
| `--no-perf` | Disable performance timings |

## Environment Variables

Many parameters can be set via environment variables:

| Variable | Parameter Equivalent |
|----------|---------------------|
| `LLAMA_ARG_MODEL` | `-m, --model` |
| `LLAMA_ARG_CTX_SIZE` | `-c, --ctx-size` |
| `LLAMA_ARG_THREADS` | `-t, --threads` |
| `LLAMA_ARG_N_PREDICT` | `-n, --predict` |
| `LLAMA_ARG_N_GPU_LAYERS` | `-ngl, --gpu-layers` |
| `HF_TOKEN` | `--hf-token` |
| `LLAMA_OFFLINE` | `--offline` |

## More Examples

**1. Chat**

```bash
# Load a local GGUF model
llama-cli -m /path/to/your/model.gguf -p "Once upon a time"
```

With temperature setting and conversation mode:

```bash
# Generate 100 tokens of creative text
llama-cli -m model.gguf -p "Once upon a time" -n 100 --temp 0.9 -no-cnv
```

Hugging Face Integration

```bash
# Download and use a model from Hugging Face
llama-cli --hf-repo microsoft/Phi-3-mini-4k-instruct-gguf:q4_k_m

# Use a specific file from HF repo
llama-cli --hf-repo microsoft/Phi-3-mini-4k-instruct-gguf --hf-file Phi-3-mini-4k-instruct-q4_k_m.gguf
```

Chat Templates

```bash
# Use built-in chat template
llama-cli -m model.gguf --chat-template llama3

# Custom chat template file
llama-cli -m model.gguf --jinja --chat-template-file my_template.jinja
```

**2. Technical Q&A Assistant**

```bash
# Start a technical assistant with lower temperature
llama-cli -m model.gguf -sys "You are a technical expert. Provide accurate, detailed answers." --temp 0.3 -cnv
```

**3. Creative Writing with High Randomness**

```bash
# Creative writing with diverse sampling
llama-cli -m model.gguf -p "Write a short story about" --temp 1.2 --top-p 0.95 --top-k 50 -n 500
```

**4. Structured JSON Output**

```bash
# Generate valid JSON
llama-cli -m model.gguf -p "Generate a user profile:" -j '{"type":"object","properties":{"name":{"type":"string"},"age":{"type":"number"}}}' -n 100
```

**5. Multi-GPU Setup**

```bash
# Use multiple GPUs with layer splitting
llama-cli -m large-model.gguf -ngl 40 -sm layer -ts 3,1 --main-gpu 0
```

**6. High-Performance CPU Setup**

```bash
# Optimize for CPU performance
llama-cli -m model.gguf -t 8 --cpu-range 0-7 --mlock --numa distribute
```

**7. Conversation with Custom Template**

```bash
# Chat with custom system prompt and template
llama-cli -m model.gguf --chat-template chatml -sys "You are a helpful coding assistant" -cnv
```

**8. Constrained Generation with Grammar**

```bash
# Generate Python function with grammar
llama-cli -m model.gguf -p "def fibonacci(n):" --grammar-file python-function.bnf -n 200
```

**9. Batch Processing with Caching**

```bash
# Process multiple prompts with caching
llama-cli -m model.gguf --prompt-cache prompts.cache --prompt-cache-all -f input-prompts.txt
```

**10. Debug and Development**

```bash
# Verbose output for debugging
llama-cli -m model.gguf -p "Test prompt" -v --log-colors --log-timestamps --no-warmup
```

## Tips for Beginners

1. **Start Simple**: Begin with basic text generation using just `-m`, `-p`, and `-n`
2. **Model Size**: Larger models are more capable but require more resources
3. **Temperature**: Lower values (0.1-0.5) for factual tasks, higher (0.8-1.2) for creative tasks
4. **Context Size**: Increase `--ctx-size` for longer conversations or documents
5. **GPU Acceleration**: Use `--gpu-layers` to speed up inference significantly
6. **Experiment**: Try different sampling parameters to find what works for your use case

## Common Issues and Solutions

### Performance Issues

- **Slow generation**: Increase `--gpu-layers` or `--threads`
- **Out of memory**: Reduce `--ctx-size` or `--batch-size`
- **High CPU usage**: Lower `--threads` or use `--cpu-range`

### Generation Quality

- **Repetitive text**: Increase `--repeat-penalty` or enable DRY sampling
- **Incoherent output**: Lower `--temp` or adjust `--top-p`
- **Too conservative**: Increase `--temp` and `--top-p`

### Model Loading

- **Model not found**: Check file path and permissions
- **Unsupported format**: Ensure model is in GGUF format
- **Slow loading**: Use `--mlock` to keep model in RAM

---

*This guide covers the essential features of llama-cli. For the most up-to-date information, always refer to `llama-cli --help`.*
