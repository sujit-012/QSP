class LongestWordInString
{
	public static void main(String[] args) 
	{
		String str = "JAVA IS A PROGRAMMING LANGUAGE HELLO WORLD WELCOME TO JAVA";
		System.out.println(longestWord(str));
	}
	
	public static String longestWord(String str)
	{
		String word = "";
		String ans = "";
		int maxLength = Integer.MIN_VALUE;
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(ch != ' ')
			{
				word = word + ch;
			}
			else if(word.length() > maxLength)
			{
				ans = word;
				maxLength = word.length();
				word = "";
			}
			else
			{
				word = "";
			}
		}
		
		return ans;
	}
}
