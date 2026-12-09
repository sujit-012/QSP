class CountOfWord 
{
	public static void main(String[] args) 
	{
		String str = "Java is a powerful programming language";
		System.out.println(countOfWord(str));
	}
	
	public static int countOfWord(String str)
	{
		int count = 0;
		str = str + " ";
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(ch == ' ')
			{
				count++;
			}
		}
		
		return count;
	}
}
