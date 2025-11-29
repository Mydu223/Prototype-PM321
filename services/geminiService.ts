import { GoogleGenAI } from "@google/genai";
import { Course } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const getCourseAdvice = async (studentName: string, major: string, availableCourses: Course[], query: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "Hệ thống AI chưa được cấu hình (Thiếu API Key).";

  const courseListStr = availableCourses.map(c => `- ${c.name} (${c.code}): ${c.credits} tín chỉ. Mô tả: ${c.description || 'Không có'}`).join('\n');

  const prompt = `
    Bạn là một cố vấn học tập tại trường đại học.
    Sinh viên: ${studentName}, Ngành: ${major}.
    
    Danh sách học phần đang mở:
    ${courseListStr}

    Câu hỏi của sinh viên: "${query}"

    Hãy tư vấn cho sinh viên dựa trên danh sách học phần trên. Trả lời ngắn gọn, súc tích, thân thiện bằng tiếng Việt.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Xin lỗi, tôi không thể đưa ra lời khuyên lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Đã có lỗi xảy ra khi kết nối với trợ lý ảo.";
  }
};

export const generateCourseDescription = async (courseName: string): Promise<string> => {
    const ai = getAiClient();
    if (!ai) return "Hệ thống AI chưa được cấu hình.";

    const prompt = `Viết một đoạn mô tả ngắn gọn (khoảng 2 câu) cho đề cương học phần đại học có tên: "${courseName}". Nội dung chuyên nghiệp, học thuật bằng tiếng Việt.`;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        return response.text || "Không thể tạo mô tả.";
    } catch (error) {
        return "Lỗi khi tạo mô tả.";
    }
}
