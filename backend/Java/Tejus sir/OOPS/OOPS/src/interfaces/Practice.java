package interfaces;

public class Practice {
	public static void main(String [] args)
	{
//		int b = 7658;
//		String str = String.valueOf(b);
		
		String str1 = "12587";
//		byte a = Byte.parseByte(str1);
//		System.out.println(a);
		
		short b = Short.parseShort(str1);
		System.out.println(b);
		
		int c = Integer.parseInt(str1);
		System.out.println(c);
		
		long d = Long.parseLong(str1);
		System.out.println(d);
		
		
		String str2 = "897.46";
		float e = Float.parseFloat(str2);
		System.out.println(e);
		
		double f = Double.parseDouble(str2);
		System.out.println(f);
		
		
	}
}
