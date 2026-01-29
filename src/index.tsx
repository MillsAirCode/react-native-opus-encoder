import OpusTurbo from './NativeOpus';

export const {
  getOBject,
  getNumbers,
  callMeLater,
  promiseNumber,
  reverseString,
  decodeOpus,
  createOpusDecoder,
  decodeOpusPacket,
  destroyOpusDecoder,
  decodeOpusFile,
  decodeOpusData,
  saveDecodedDataAsWav,
  createOpusEncoder,
  encodeOpusPacket,
  destroyOpusEncoder,
  setEncoderBitrate,
} = OpusTurbo;

// Opus application types
export const OPUS_APPLICATION_VOIP = 2048;
export const OPUS_APPLICATION_AUDIO = 2049;
export const OPUS_APPLICATION_RESTRICTED_LOWDELAY = 2051;
