class StringCompression 
{
	public static void main(String[] args) 
	{
		String str = "aaabbccccdd";
		System.out.println(stringCompression(str));
	}
	
	public static String stringCompression(String str)
	{
		StringBuilder sb = new StringBuilder();
		int count = 1;
		
		for(int i = 0; i < str.length() - 1; i++)
		{
			char ch = str.charAt(i);
			
			if(ch != str.charAt(i + 1))
			{
				sb.append(ch);
				sb.append(count);
				count = 1;
			}
			else
			{
				count++;
			}
		}
		
		sb.append(str.charAt(str.length() -1 ));
		sb.append(count);
		
		return sb.toString();
	}
}
