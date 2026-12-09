class ReplaceSpaceWithSpecialChar 
{
	public static void main(String[] args) 
	{
		String str = "Java is a powerful programming language";
		System.out.println(replaceSpace(str));
	}
	
	public static String replaceSpace(String str)
	{
		StringBuilder sb = new StringBuilder();
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(ch == ' ')
			{
				sb.append('_');
			}
			else
			{
				sb.append(ch);
			}
		}
		
		return sb.toString();
	}
		
}
