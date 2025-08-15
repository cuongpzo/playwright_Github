/**
 * Copyright (c) Microsoft Corporation.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

export class StringWriter {
  private _content: string = '';

  write(buffer: string | Uint8Array, cb?: (err?: Error) => void): boolean;
  write(str: string | Uint8Array, encoding?: BufferEncoding, cb?: (err?: Error) => void): boolean;
  write(chunk: string | Uint8Array, encodingOrCb?: BufferEncoding | ((err?: Error) => void), cb?: (err?: Error) => void): boolean {
    let encoding: BufferEncoding | undefined;
    let callback: ((err?: Error) => void) | undefined;

    if (typeof encodingOrCb === 'function') {
      callback = encodingOrCb;
      encoding = undefined;
    } else {
      encoding = encodingOrCb;
      callback = cb;
    }

    if (chunk instanceof Uint8Array)
      this._content += Buffer.from(chunk).toString(encoding || 'utf-8');
    else
      this._content += chunk;

    if (callback)
      process.nextTick(callback);
    return true;
  }

  content() {
    return this._content;
  }
}
