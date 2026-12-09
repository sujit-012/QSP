class ReverseString 
{
	public static void main(String[] args) 
	{
		String str = "programming";
		System.out.println(str);
		System.out.println(reverseString(str));
	}
	
	
	public static String reverseString(String str)
	{
		StringBuilder sb = new StringBuilder();
		
		for(int i = str.length() - 1; i >= 0; i--)
			
		{
			char ch = str.charAt(i);
			sb.append(ch);
		}
		
		return sb.toString();
	}
}
