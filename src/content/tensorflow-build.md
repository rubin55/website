---
tags: [note, command, howto, development]
title: TensorFlow build
description: Steps to build and install TensorFlow from source with Bazel for aarch64, with optimization flags and MKL.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:13+02:00
---

Activate a virtual environment and install some dependencies.

```bash
cd python-stuff
. .venv/$(hostname)/bin/activate
pip install keras_applications keras_preprocessing wheel
```

Check out tensorflow and enter directory.

```bash
git clone https://github.com/tensorflow/tensorflow.git
cd tensorflow/
```

Configure tensorflow.

```bash
./configure
```

Build and set various compile-time options.

```bash
bazel build -c opt --copt=-O2 --copt=-std=c++11 --copt=-funsafe-math-optimizations --copt=-ftree-vectorize --verbose_failures --config=noaws --config=nogcp --config=nohdfs  --config=nonccl --config=mkl_aarch64 //tensorflow/tools/pip_package:build_pip_package
```

Build pip package and put it in the 'package' directory.

```bash
./bazel-bin/tensorflow/tools/pip_package/build_pip_package package
```

Install pip package.

```bash
pip install package/tensorflow-2.8.0-cp39-cp39-linux_aarch64.whl
```
