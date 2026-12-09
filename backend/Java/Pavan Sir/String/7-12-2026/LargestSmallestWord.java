class LargestSmallestWord 
{
	public static void main(String[] args) 
	{
		String str = "Java is a powerful programming language";
		largestSmallestWord(str);
	}
	
	public static void largestSmallestWord(String str)
	{
		str = str + " ";
		StringBuilder word = new StringBuilder();
		String largest = "";
		String smallest = str;
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(ch != ' ')
			{
				word.append(ch);
			}
			else
			{
				if(word.length() > largest.length())
				{
					largest = word.toString();
				}
				else if(word.length() < smallest.length())
				{
					smallest = word.toString();
				}
				
				word = new StringBuilder();
			}
		}
		
		System.out.println("Largest word : " + largest);
		System.out.println("Smallest Word : " + smallest);
	}
}
