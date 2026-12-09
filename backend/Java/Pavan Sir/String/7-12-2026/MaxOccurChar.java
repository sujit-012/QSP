class MaxOccurChar 
{
	public static void main(String[] args) 
	{
		String str = "Java is a powerful programming language";
		System.out.println(maxOccChar(str));
	}
	
	public static char maxOccChar(String str)
	{
		int [] freq = new int[256];
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			freq[ch]++;
		}
		
		int maxCount = 0;
		char maxChar = ' ';
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(freq[ch] > maxCount)
			{
				maxCount = freq[ch];
				maxChar = ch;
			}
		}
		
		return maxChar;
	}
}
