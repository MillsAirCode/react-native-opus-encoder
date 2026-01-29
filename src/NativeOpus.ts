import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  reverseString: (str: string) => string;

  getNumbers: () => Array<number>;

  getOBject: () => { [key: string]: string };

  promiseNumber: (value: number) => Promise<number>;

  callMeLater: (successCB: () => void, failureCB: () => void) => void;

  decodeOpus(encodedData: string): string;

  createOpusDecoder(
    sampleRate: number,
    channels: number
  ): Promise<{
    success: boolean;
    decoderId?: number;
    error?: string;
  }>;

  decodeOpusPacket(
    packetBase64: string,
    decoderId: number
  ): Promise<{
    success: boolean;
    decodedDataBase64?: string;
    samplesDecoded?: number;
    error?: string;
  }>;

  destroyOpusDecoder(decoderId: number): Promise<{
    success: boolean;
    error?: string;
  }>;

  decodeOpusFile(
    filepath: string,
    decoderId: number,
    chunkSize: number
  ): Promise<{
    success: boolean;
    decodedDataBase64?: string;
    samplesDecoded?: number;
    processingTimeMs?: number;
    error?: string;
  }>;

  decodeOpusData(
    dataBase64: string,
    decoderId: number,
    chunkSize: number
  ): Promise<{
    success: boolean;
    decodedDataBase64?: string;
    samplesDecoded?: number;
    processingTimeMs?: number;
    error?: string;
  }>;

  saveDecodedDataAsWav(
    decodedDataBase64: string,
    filepath: string,
    sampleRate: number,
    channels: number
  ): Promise<{
    success: boolean;
    filepath?: string;
    error?: string;
  }>;

  // Encoder methods
  createOpusEncoder(
    sampleRate: number,
    channels: number,
    application: number
  ): Promise<{
    success: boolean;
    encoderId?: number;
    error?: string;
  }>;

  encodeOpusPacket(
    pcmBase64: string,
    encoderId: number,
    frameSize: number
  ): Promise<{
    success: boolean;
    encodedDataBase64?: string;
    encodedBytes?: number;
    samplesEncoded?: number;
    error?: string;
  }>;

  destroyOpusEncoder(encoderId: number): Promise<{
    success: boolean;
    error?: string;
  }>;

  setEncoderBitrate(encoderId: number, bitrate: number): Promise<{
    success: boolean;
    error?: string;
  }>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('OpusTurbo');
